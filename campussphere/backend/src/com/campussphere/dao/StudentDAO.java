package com.campussphere.dao;

import com.campussphere.model.Student;
import com.campussphere.util.DBConnection;

import java.sql.*;
import java.util.*;

/**
 * JDBC Data Access Object handling all Student CRUD, search, and analytics queries.
 */
public class StudentDAO {

    public List<Student> getAllStudents(String query, String departmentFilter) throws SQLException {
        List<Student> list = new ArrayList<>();
        StringBuilder sql = new StringBuilder(
            "SELECT id, usn, full_name, department, year_semester, email, phone, address, created_at " +
            "FROM students WHERE 1=1 "
        );
        List<String> params = new ArrayList<>();

        if (query != null && !query.isBlank()) {
            sql.append("AND (LOWER(full_name) LIKE ? OR LOWER(usn) LIKE ?) ");
            String pattern = "%" + query.trim().toLowerCase() + "%";
            params.add(pattern);
            params.add(pattern);
        }
        if (departmentFilter != null && !departmentFilter.isBlank() && !"all".equalsIgnoreCase(departmentFilter)) {
            sql.append("AND department = ? ");
            params.add(departmentFilter.trim());
        }
        sql.append("ORDER BY created_at DESC, id DESC");

        try (Connection conn = DBConnection.getConnection();
             PreparedStatement stmt = conn.prepareStatement(sql.toString())) {
            for (int i = 0; i < params.size(); i++) {
                stmt.setString(i + 1, params.get(i));
            }
            try (ResultSet rs = stmt.executeQuery()) {
                while (rs.next()) {
                    list.add(mapStudent(rs));
                }
            }
        }
        return list;
    }

    public Student addStudent(Student student) throws SQLException {
        String sql = "INSERT INTO students (usn, full_name, department, year_semester, email, phone, address) " +
                     "VALUES (?, ?, ?, ?, ?, ?, ?)";
        try (Connection conn = DBConnection.getConnection();
             PreparedStatement stmt = conn.prepareStatement(sql, Statement.RETURN_GENERATED_KEYS)) {
            stmt.setString(1, student.getUsn());
            stmt.setString(2, student.getFullName());
            stmt.setString(3, student.getDepartment());
            stmt.setString(4, student.getYearSemester());
            stmt.setString(5, student.getEmail());
            stmt.setString(6, student.getPhone());
            stmt.setString(7, student.getAddress());
            stmt.executeUpdate();
            try (ResultSet keys = stmt.getGeneratedKeys()) {
                if (keys.next()) {
                    student.setId(keys.getInt(1));
                }
            }
        }
        return student;
    }

    public boolean updateStudent(Student student) throws SQLException {
        String sql = "UPDATE students SET usn = ?, full_name = ?, department = ?, year_semester = ?, " +
                     "email = ?, phone = ?, address = ? WHERE id = ?";
        try (Connection conn = DBConnection.getConnection();
             PreparedStatement stmt = conn.prepareStatement(sql)) {
            stmt.setString(1, student.getUsn());
            stmt.setString(2, student.getFullName());
            stmt.setString(3, student.getDepartment());
            stmt.setString(4, student.getYearSemester());
            stmt.setString(5, student.getEmail());
            stmt.setString(6, student.getPhone());
            stmt.setString(7, student.getAddress());
            stmt.setInt(8, student.getId());
            return stmt.executeUpdate() > 0;
        }
    }

    public boolean deleteStudent(int id) throws SQLException {
        String sql = "DELETE FROM students WHERE id = ?";
        try (Connection conn = DBConnection.getConnection();
             PreparedStatement stmt = conn.prepareStatement(sql)) {
            stmt.setInt(1, id);
            return stmt.executeUpdate() > 0;
        }
    }

    public Map<String, Integer> getDepartmentCounts() throws SQLException {
        Map<String, Integer> counts = new LinkedHashMap<>();
        String sql = "SELECT department, COUNT(*) AS total FROM students GROUP BY department ORDER BY total DESC";
        try (Connection conn = DBConnection.getConnection();
             PreparedStatement stmt = conn.prepareStatement(sql);
             ResultSet rs = stmt.executeQuery()) {
            while (rs.next()) {
                counts.put(rs.getString("department"), rs.getInt("total"));
            }
        }
        return counts;
    }

    private static Student mapStudent(ResultSet rs) throws SQLException {
        return new Student(
            rs.getInt("id"),
            rs.getString("usn"),
            rs.getString("full_name"),
            rs.getString("department"),
            rs.getString("year_semester"),
            rs.getString("email"),
            rs.getString("phone"),
            rs.getString("address"),
            rs.getTimestamp("created_at")
        );
    }
}
