package com.campussphere.server;

import com.campussphere.dao.AuthDAO;
import com.campussphere.dao.StudentDAO;
import com.campussphere.model.AdminUser;
import com.campussphere.model.Student;
import com.campussphere.util.ValidationUtil;
import com.sun.net.httpserver.HttpExchange;
import com.sun.net.httpserver.HttpServer;

import java.io.IOException;
import java.io.OutputStream;
import java.net.InetSocketAddress;
import java.net.URLDecoder;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.sql.SQLException;
import java.util.*;

/**
 * Pure Java Backend HTTP Server connecting the HTML/CSS/JS frontend
 * with the MySQL JDBC persistence layer.
 */
public class CampusSphereServer {
    private static final int PORT = Integer.parseInt(System.getenv().getOrDefault("PORT", "8080"));
    private static final StudentDAO studentDAO = new StudentDAO();
    private static final AuthDAO authDAO = new AuthDAO();
    private static final Set<String> activeTokens = Collections.synchronizedSet(new HashSet<>());

    public static void main(String[] args) throws IOException {
        HttpServer server = HttpServer.create(new InetSocketAddress(PORT), 0);

        server.createContext("/api/auth/login", CampusSphereServer::handleLogin);
        server.createContext("/api/auth/logout", CampusSphereServer::handleLogout);
        server.createContext("/api/students", CampusSphereServer::handleStudents);
        server.createContext("/api/stats", CampusSphereServer::handleStats);
        server.createContext("/", CampusSphereServer::handleStaticFiles);

        server.setExecutor(null);
        server.start();
        System.out.println("CampusSphere Java Server running at http://localhost:" + PORT);
    }

    private static void handleLogin(HttpExchange exchange) throws IOException {
        if (!"POST".equalsIgnoreCase(exchange.getRequestMethod())) {
            sendJson(exchange, 405, "{\"error\":\"Method not allowed\"}");
            return;
        }
        Map<String, String> body = parseSimpleJson(readBody(exchange));
        String username = body.getOrDefault("username", "");
        String password = body.getOrDefault("password", "");
        try {
            Optional<AdminUser> admin = authDAO.authenticate(username, password);
            if (admin.isPresent()) {
                String token = UUID.randomUUID().toString();
                activeTokens.add(token);
                AdminUser u = admin.get();
                String json = "{\"token\":\"" + token + "\",\"fullName\":\"" + Student.escapeJson(u.getFullName()) + "\",\"role\":\"" + Student.escapeJson(u.getRole()) + "\"}";
                sendJson(exchange, 200, json);
            } else {
                sendJson(exchange, 401, "{\"error\":\"Invalid credentials\"}");
            }
        } catch (SQLException e) {
            sendJson(exchange, 500, "{\"error\":\"" + Student.escapeJson(e.getMessage()) + "\"}");
        }
    }

    private static void handleLogout(HttpExchange exchange) throws IOException {
        String token = exchange.getRequestHeaders().getFirst("Authorization");
        if (token != null) {
            activeTokens.remove(token.replace("Bearer ", "").trim());
        }
        sendJson(exchange, 200, "{\"message\":\"Logged out\"}");
    }

    private static void handleStudents(HttpExchange exchange) throws IOException {
        String method = exchange.getRequestMethod().toUpperCase();
        String path = exchange.getRequestURI().getPath();
        Map<String, String> query = parseQueryParams(exchange.getRequestURI().getRawQuery());

        try {
            if ("GET".equals(method)) {
                List<Student> students = studentDAO.getAllStudents(query.get("q"), query.get("department"));
                StringBuilder sb = new StringBuilder("[");
                for (int i = 0; i < students.size(); i++) {
                    if (i > 0) sb.append(",");
                    sb.append(students.get(i).toJson());
                }
                sb.append("]");
                sendJson(exchange, 200, sb.toString());
            } else if ("POST".equals(method)) {
                Student s = studentFromMap(parseSimpleJson(readBody(exchange)));
                String validationError = ValidationUtil.validate(s);
                if (validationError != null) {
                    sendJson(exchange, 400, "{\"error\":\"" + Student.escapeJson(validationError) + "\"}");
                    return;
                }
                Student created = studentDAO.addStudent(s);
                sendJson(exchange, 201, created.toJson());
            } else if ("PUT".equals(method)) {
                int id = extractIdFromPath(path);
                Student s = studentFromMap(parseSimpleJson(readBody(exchange)));
                s.setId(id);
                String validationError = ValidationUtil.validate(s);
                if (validationError != null) {
                    sendJson(exchange, 400, "{\"error\":\"" + Student.escapeJson(validationError) + "\"}");
                    return;
                }
                if (studentDAO.updateStudent(s)) {
                    sendJson(exchange, 200, s.toJson());
                } else {
                    sendJson(exchange, 404, "{\"error\":\"Student not found\"}");
                }
            } else if ("DELETE".equals(method)) {
                int id = extractIdFromPath(path);
                if (studentDAO.deleteStudent(id)) {
                    sendJson(exchange, 200, "{\"deleted\":true}");
                } else {
                    sendJson(exchange, 404, "{\"error\":\"Student not found\"}");
                }
            } else {
                sendJson(exchange, 405, "{\"error\":\"Method not allowed\"}");
            }
        } catch (SQLException e) {
            sendJson(exchange, 400, "{\"error\":\"" + Student.escapeJson(e.getMessage()) + "\"}");
        }
    }

    private static void handleStats(HttpExchange exchange) throws IOException {
        try {
            Map<String, Integer> deptCounts = studentDAO.getDepartmentCounts();
            int total = deptCounts.values().stream().mapToInt(Integer::intValue).sum();
            StringBuilder deptJson = new StringBuilder("{");
            int idx = 0;
            for (Map.Entry<String, Integer> entry : deptCounts.entrySet()) {
                if (idx++ > 0) deptJson.append(",");
                deptJson.append("\"").append(Student.escapeJson(entry.getKey())).append("\":").append(entry.getValue());
            }
            deptJson.append("}");
            sendJson(exchange, 200, "{\"totalStudents\":" + total + ",\"departments\":" + deptJson + "}");
        } catch (SQLException e) {
            sendJson(exchange, 500, "{\"error\":\"" + Student.escapeJson(e.getMessage()) + "\"}");
        }
    }

    private static void handleStaticFiles(HttpExchange exchange) throws IOException {
        String reqPath = exchange.getRequestURI().getPath();
        if ("/".equals(reqPath)) reqPath = "/index.html";
        Path filePath = Paths.get("frontend", reqPath.substring(1)).normalize();
        if (!filePath.startsWith(Paths.get("frontend")) || !Files.exists(filePath) || Files.isDirectory(filePath)) {
            filePath = Paths.get("frontend/index.html");
        }
        byte[] bytes = Files.readAllBytes(filePath);
        String contentType = reqPath.endsWith(".css") ? "text/css"
                : reqPath.endsWith(".js") ? "application/javascript"
                : "text/html; charset=UTF-8";
        exchange.getResponseHeaders().set("Content-Type", contentType);
        exchange.sendResponseHeaders(200, bytes.length);
        try (OutputStream os = exchange.getResponseBody()) {
            os.write(bytes);
        }
    }

    private static Student studentFromMap(Map<String, String> map) {
        return new Student(
            map.getOrDefault("usn", ""),
            map.getOrDefault("fullName", ""),
            map.getOrDefault("department", ""),
            map.getOrDefault("yearSemester", ""),
            map.getOrDefault("email", ""),
            map.getOrDefault("phone", ""),
            map.getOrDefault("address", "")
        );
    }

    private static int extractIdFromPath(String path) {
        String[] parts = path.split("/");
        return Integer.parseInt(parts[parts.length - 1]);
    }

    private static String readBody(HttpExchange exchange) throws IOException {
        return new String(exchange.getRequestBody().readAllBytes(), StandardCharsets.UTF_8);
    }

    private static void sendJson(HttpExchange exchange, int status, String json) throws IOException {
        byte[] bytes = json.getBytes(StandardCharsets.UTF_8);
        exchange.getResponseHeaders().set("Content-Type", "application/json; charset=UTF-8");
        exchange.sendResponseHeaders(status, bytes.length);
        try (OutputStream os = exchange.getResponseBody()) {
            os.write(bytes);
        }
    }

    private static Map<String, String> parseQueryParams(String raw) {
        Map<String, String> map = new HashMap<>();
        if (raw == null || raw.isBlank()) return map;
        for (String pair : raw.split("&")) {
            String[] kv = pair.split("=", 2);
            if (kv.length == 2) {
                map.put(URLDecoder.decode(kv[0], StandardCharsets.UTF_8),
                        URLDecoder.decode(kv[1], StandardCharsets.UTF_8));
            }
        }
        return map;
    }

    private static Map<String, String> parseSimpleJson(String json) {
        Map<String, String> map = new HashMap<>();
        if (json == null) return map;
        String trimmed = json.trim();
        if (trimmed.startsWith("{") && trimmed.endsWith("}")) {
            trimmed = trimmed.substring(1, trimmed.length() - 1);
        }
        for (String entry : trimmed.split(",(?=(?:[^\"]*\"[^\"]*\")*[^\"]*$)")) {
            String[] kv = entry.split(":", 2);
            if (kv.length == 2) {
                String k = kv[0].trim().replaceAll("^\"|\"$", "");
                String v = kv[1].trim().replaceAll("^\"|\"$", "");
                map.put(k, v);
            }
        }
        return map;
    }
}
