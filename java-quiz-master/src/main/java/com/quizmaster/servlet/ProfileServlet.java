package com.quizmaster.servlet;

import com.quizmaster.dao.AttemptDAO;
import com.quizmaster.dao.UserDAO;
import com.quizmaster.model.QuizAttempt;
import com.quizmaster.model.User;
import jakarta.servlet.ServletException;
import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.servlet.http.HttpSession;

import java.io.IOException;
import java.sql.SQLException;
import java.util.List;

@WebServlet(name = "ProfileServlet", urlPatterns = {"/profile"})
public class ProfileServlet extends HttpServlet {
    private final UserDAO userDAO = new UserDAO();
    private final AttemptDAO attemptDAO = new AttemptDAO();

    @Override
    protected void doGet(HttpServletRequest req, HttpServletResponse resp) throws ServletException, IOException {
        HttpSession session = req.getSession(false);
        User currentUser = session != null ? (User) session.getAttribute("currentUser") : null;
        if (currentUser == null) {
            resp.sendRedirect(req.getContextPath() + "/login");
            return;
        }
        try {
            List<QuizAttempt> attempts = attemptDAO.getUserAttempts(currentUser.getId());
            req.setAttribute("attempts", attempts);
            req.getRequestDispatcher("/profile.jsp").forward(req, resp);
        } catch (SQLException e) {
            throw new ServletException("Error loading profile", e);
        }
    }

    @Override
    protected void doPost(HttpServletRequest req, HttpServletResponse resp) throws ServletException, IOException {
        HttpSession session = req.getSession(false);
        User currentUser = session != null ? (User) session.getAttribute("currentUser") : null;
        if (currentUser == null) {
            resp.sendRedirect(req.getContextPath() + "/login");
            return;
        }

        String fullName = req.getParameter("fullName");
        String email = req.getParameter("email");
        String bio = req.getParameter("bio");
        String preferredSubject = req.getParameter("preferredSubject");

        try {
            userDAO.updateProfile(currentUser.getId(), fullName, email, bio, preferredSubject);
            currentUser.setFullName(fullName);
            currentUser.setEmail(email);
            currentUser.setBio(bio);
            currentUser.setPreferredSubject(preferredSubject);
            session.setAttribute("currentUser", currentUser);
            req.setAttribute("success", "Profile updated.");
            req.setAttribute("attempts", attemptDAO.getUserAttempts(currentUser.getId()));
            req.getRequestDispatcher("/profile.jsp").forward(req, resp);
        } catch (SQLException e) {
            throw new ServletException("Error updating profile", e);
        }
    }
}
