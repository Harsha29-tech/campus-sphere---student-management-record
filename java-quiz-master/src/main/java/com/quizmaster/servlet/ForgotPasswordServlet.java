package com.quizmaster.servlet;

import com.quizmaster.dao.UserDAO;
import com.quizmaster.model.User;
import jakarta.servlet.ServletException;
import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

import java.io.IOException;
import java.sql.SQLException;
import java.util.Optional;

@WebServlet(name = "ForgotPasswordServlet", urlPatterns = {"/forgot-password"})
public class ForgotPasswordServlet extends HttpServlet {
    private final UserDAO userDAO = new UserDAO();

    @Override
    protected void doGet(HttpServletRequest req, HttpServletResponse resp) throws ServletException, IOException {
        req.getRequestDispatcher("/forgot-password.jsp").forward(req, resp);
    }

    @Override
    protected void doPost(HttpServletRequest req, HttpServletResponse resp) throws ServletException, IOException {
        String email = req.getParameter("email");
        String newPassword = req.getParameter("newPassword");

        if (email == null || email.isBlank()) {
            req.setAttribute("error", "Please enter your registered email address.");
            req.getRequestDispatcher("/forgot-password.jsp").forward(req, resp);
            return;
        }

        try {
            Optional<User> userOpt = userDAO.findByEmail(email);
            if (userOpt.isEmpty()) {
                req.setAttribute("error", "No account found with that email address.");
                req.getRequestDispatcher("/forgot-password.jsp").forward(req, resp);
                return;
            }
            if (newPassword == null || newPassword.length() < 6) {
                req.setAttribute("verifiedEmail", email.trim().toLowerCase());
                req.setAttribute("error", "Please provide a new password with at least 6 characters.");
                req.getRequestDispatcher("/forgot-password.jsp").forward(req, resp);
                return;
            }
            userDAO.updatePasswordByEmail(email, newPassword);
            req.setAttribute("success", "Password updated successfully. You can now sign in.");
            req.getRequestDispatcher("/login.jsp").forward(req, resp);
        } catch (SQLException e) {
            throw new ServletException("Password reset error", e);
        }
    }
}
