package com.quizmaster.servlet;

import com.quizmaster.dao.AttemptDAO;
import com.quizmaster.dao.QuizDAO;
import com.quizmaster.dao.UserDAO;
import jakarta.servlet.ServletException;
import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

import java.io.IOException;
import java.sql.SQLException;

@WebServlet(name = "HomeServlet", urlPatterns = {"", "/home"})
public class HomeServlet extends HttpServlet {
    private final QuizDAO quizDAO = new QuizDAO();
    private final UserDAO userDAO = new UserDAO();
    private final AttemptDAO attemptDAO = new AttemptDAO();

    @Override
    protected void doGet(HttpServletRequest req, HttpServletResponse resp) throws ServletException, IOException {
        try {
            req.setAttribute("categories", quizDAO.getAllCategories());
            req.setAttribute("popularQuizzes", quizDAO.getQuizzes("all", true));
            req.setAttribute("recentQuizzes", quizDAO.getQuizzes("all", false));
            req.setAttribute("totalQuizzes", quizDAO.countQuizzes());
            req.setAttribute("totalParticipants", userDAO.countParticipants());
            req.setAttribute("topLeaderboard", attemptDAO.getLeaderboard("all", 5));
            req.getRequestDispatcher("/index.jsp").forward(req, resp);
        } catch (SQLException e) {
            throw new ServletException("Database error loading home page", e);
        }
    }
}
