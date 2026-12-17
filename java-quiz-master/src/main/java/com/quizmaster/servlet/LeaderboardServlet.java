package com.quizmaster.servlet;

import com.quizmaster.dao.AttemptDAO;
import com.quizmaster.dao.QuizDAO;
import jakarta.servlet.ServletException;
import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

import java.io.IOException;
import java.sql.SQLException;

@WebServlet(name = "LeaderboardServlet", urlPatterns = {"/leaderboard"})
public class LeaderboardServlet extends HttpServlet {
    private final AttemptDAO attemptDAO = new AttemptDAO();
    private final QuizDAO quizDAO = new QuizDAO();

    @Override
    protected void doGet(HttpServletRequest req, HttpServletResponse resp) throws ServletException, IOException {
        String category = req.getParameter("category");
        try {
            req.setAttribute("categories", quizDAO.getAllCategories());
            req.setAttribute("selectedCategory", category != null ? category : "all");
            req.setAttribute("leaderboard", attemptDAO.getLeaderboard(category, 50));
            req.getRequestDispatcher("/leaderboard.jsp").forward(req, resp);
        } catch (SQLException e) {
            throw new ServletException("Error loading leaderboard", e);
        }
    }
}
