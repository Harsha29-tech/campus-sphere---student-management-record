package com.quizmaster.servlet;

import com.quizmaster.dao.QuizDAO;
import com.quizmaster.model.Question;
import com.quizmaster.model.Quiz;
import jakarta.servlet.ServletException;
import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

import java.io.IOException;
import java.sql.SQLException;
import java.util.List;
import java.util.Optional;

@WebServlet(name = "QuizServlet", urlPatterns = {"/quizzes", "/take-quiz"})
public class QuizServlet extends HttpServlet {
    private final QuizDAO quizDAO = new QuizDAO();

    @Override
    protected void doGet(HttpServletRequest req, HttpServletResponse resp) throws ServletException, IOException {
        String path = req.getServletPath();
        try {
            if ("/take-quiz".equals(path)) {
                String idParam = req.getParameter("id");
                if (idParam == null || idParam.isBlank()) {
                    resp.sendRedirect(req.getContextPath() + "/quizzes");
                    return;
                }
                int quizId = Integer.parseInt(idParam);
                Optional<Quiz> quizOpt = quizDAO.getQuizById(quizId);
                if (quizOpt.isEmpty()) {
                    resp.sendRedirect(req.getContextPath() + "/quizzes");
                    return;
                }
                List<Question> questions = quizDAO.getQuestionsByQuizId(quizId);
                req.setAttribute("quiz", quizOpt.get());
                req.setAttribute("questions", questions);
                req.getRequestDispatcher("/take-quiz.jsp").forward(req, resp);
            } else {
                String category = req.getParameter("category");
                req.setAttribute("categories", quizDAO.getAllCategories());
                req.setAttribute("selectedCategory", category != null ? category : "all");
                req.setAttribute("quizzes", quizDAO.getQuizzes(category, false));
                req.getRequestDispatcher("/quizzes.jsp").forward(req, resp);
            }
        } catch (SQLException | NumberFormatException e) {
            throw new ServletException("Error loading quizzes", e);
        }
    }
}
