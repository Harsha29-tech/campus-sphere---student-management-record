package com.quizmaster.servlet;

import com.quizmaster.dao.UserDAO;
import com.quizmaster.model.User;
import com.quizmaster.util.PasswordUtil;
import jakarta.servlet.ServletException;
import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

import java.io.IOException;
import java.sql.SQLException;

@WebServlet(name = "RegisterServlet", urlPatterns = {"/register"})
public class RegisterServlet extends HttpServlet {
    private final UserDAO userDAO = new UserDAO();

    @Override
    protected void doGet(HttpServletRequest req, HttpServletResponse resp) throws ServletException, IOException {
        req.getRequestDispatcher("/register.jsp").forward(req, resp);
    }

    @Override
    protected void doPost(HttpServletRequest req, HttpServletResponse resp) throws ServletException, IOException {
        String fullName = req.getParameter("fullName");
        String email = req.getParameter("email");
        String username = req.getParameter("username");
        String password = req.getParameter("password");

        if (fullName == null || email == null || username == null || password == null ||
            fullName.isBlank() || email.isBlank() || username.isBlank() || password.length() < 6) {
            req.setAttribute("error", "All fields are required and password must be at least 6 characters.");
            req.getRequestDispatcher("/register.jsp").forward(req, resp);
            return;
        }

        try {
            if (userDAO.existsByUsernameOrEmail(username, email)) {
                req.setAttribute("error", "Username or email is already registered.");
                req.getRequestDispatcher("/register.jsp").forward(req, resp);
                return;
            }
            String salt = PasswordUtil.generateSalt();
            String hash = PasswordUtil.hashPassword(password, salt);
            User user = new User(fullName.trim(), email.trim().toLowerCase(), username.trim(), hash, salt);
            if (userDAO.registerUser(user)) {
                req.getSession(true).setAttribute("currentUser", user);
                resp.sendRedirect(req.getContextPath() + "/home");
            } else {
                req.setAttribute("error", "Registration failed. Please try again.");
                req.getRequestDispatcher("/register.jsp").forward(req, resp);
            }
        } catch (SQLException e) {
            throw new ServletException("Registration error", e);
        }
    }
}
