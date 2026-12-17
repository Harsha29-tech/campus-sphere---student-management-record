package com.quizmaster.servlet;

import com.quizmaster.dao.AttemptDAO;
import com.quizmaster.dao.QuizDAO;
import com.quizmaster.model.Question;
import com.quizmaster.model.Quiz;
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
import java.util.*;

@WebServlet(name = "SubmitQuizServlet", urlPatterns = {"/submit-quiz"})
public class SubmitQuizServlet extends HttpServlet {
    private final QuizDAO quizDAO = new QuizDAO();
    private final AttemptDAO attemptDAO = new AttemptDAO();

    @Override
    protected void doPost(HttpServletRequest req, HttpServletResponse resp) throws ServletException, IOException {
        try {
            int quizId = Integer.parseInt(req.getParameter("quizId"));
            int timeTaken = Integer.parseInt(req.getParameter("timeTakenSeconds"));

            Optional<Quiz> quizOpt = quizDAO.getQuizById(quizId);
            if (quizOpt.isEmpty()) {
                resp.sendRedirect(req.getContextPath() + "/quizzes");
                return;
            }

            List<Question> questions = quizDAO.getQuestionsByQuizId(quizId);
            int score = 0;
            Map<Integer, String> userAnswers = new HashMap<>();

            for (Question q : questions) {
                String answer = req.getParameter("q_" + q.getId());
                userAnswers.put(q.getId(), answer);
                if (q.isCorrectChoice(answer)) {
                    score++;
                }
            }

            HttpSession session = req.getSession(false);
            User currentUser = session != null ? (User) session.getAttribute("currentUser") : null;

            QuizAttempt attempt = new QuizAttempt(
                currentUser != null ? currentUser.getId() : 0,
                quizId,
                score,
                questions.size(),
                timeTaken
            );
            attempt.setQuizTitle(quizOpt.get().getTitle());
            attempt.setCategoryName(quizOpt.get().getCategoryName());

            if (currentUser != null) {
                attemptDAO.saveAttempt(attempt);
            }

            req.setAttribute("quiz", quizOpt.get());
            req.setAttribute("questions", questions);
            req.setAttribute("userAnswers", userAnswers);
            req.setAttribute("attempt", attempt);
            req.getRequestDispatcher("/result.jsp").forward(req, resp);
        } catch (SQLException | NumberFormatException e) {
            throw new ServletException("Error grading quiz submission", e);
        }
    }
}
