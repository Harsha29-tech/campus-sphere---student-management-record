package com.quizmaster.dao;

import com.quizmaster.model.Category;
import com.quizmaster.model.Question;
import com.quizmaster.model.Quiz;
import com.quizmaster.util.DBConnection;

import java.sql.*;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

public class QuizDAO {

    public List<Category> getAllCategories() throws SQLException {
        List<Category> categories = new ArrayList<>();
        String sql = "SELECT c.id, c.slug, c.name, c.description, COUNT(q.id) AS quiz_count " +
                     "FROM categories c LEFT JOIN quizzes q ON c.id = q.category_id " +
                     "GROUP BY c.id ORDER BY c.id ASC";
        try (Connection conn = DBConnection.getConnection();
             PreparedStatement stmt = conn.prepareStatement(sql);
             ResultSet rs = stmt.executeQuery()) {
            while (rs.next()) {
                Category category = new Category(
                    rs.getInt("id"),
                    rs.getString("slug"),
                    rs.getString("name"),
                    rs.getString("description")
                );
                category.setQuizCount(rs.getInt("quiz_count"));
                categories.add(category);
            }
        }
        return categories;
    }

    public List<Quiz> getQuizzes(String categorySlug, boolean popularOnly) throws SQLException {
        List<Quiz> quizzes = new ArrayList<>();
        StringBuilder sql = new StringBuilder(
            "SELECT q.id, q.category_id, c.name AS category_name, q.title, q.description, " +
            "q.difficulty, q.duration_seconds, q.is_popular, q.created_at, " +
            "(SELECT COUNT(*) FROM questions qs WHERE qs.quiz_id = q.id) AS question_count " +
            "FROM quizzes q JOIN categories c ON q.category_id = c.id WHERE 1=1 "
        );
        if (categorySlug != null && !categorySlug.isEmpty() && !"all".equalsIgnoreCase(categorySlug)) {
            sql.append("AND c.slug = ? ");
        }
        if (popularOnly) {
            sql.append("AND q.is_popular = TRUE ");
        }
        sql.append("ORDER BY q.created_at DESC, q.id ASC");

        try (Connection conn = DBConnection.getConnection();
             PreparedStatement stmt = conn.prepareStatement(sql.toString())) {
            if (categorySlug != null && !categorySlug.isEmpty() && !"all".equalsIgnoreCase(categorySlug)) {
                stmt.setString(1, categorySlug);
            }
            try (ResultSet rs = stmt.executeQuery()) {
                while (rs.next()) {
                    quizzes.add(mapQuiz(rs));
                }
            }
        }
        return quizzes;
    }

    public Optional<Quiz> getQuizById(int quizId) throws SQLException {
        String sql = "SELECT q.id, q.category_id, c.name AS category_name, q.title, q.description, " +
                     "q.difficulty, q.duration_seconds, q.is_popular, q.created_at, " +
                     "(SELECT COUNT(*) FROM questions qs WHERE qs.quiz_id = q.id) AS question_count " +
                     "FROM quizzes q JOIN categories c ON q.category_id = c.id WHERE q.id = ?";
        try (Connection conn = DBConnection.getConnection();
             PreparedStatement stmt = conn.prepareStatement(sql)) {
            stmt.setInt(1, quizId);
            try (ResultSet rs = stmt.executeQuery()) {
                if (rs.next()) {
                    return Optional.of(mapQuiz(rs));
                }
            }
        }
        return Optional.empty();
    }

    public List<Question> getQuestionsByQuizId(int quizId) throws SQLException {
        List<Question> questions = new ArrayList<>();
        String sql = "SELECT id, quiz_id, prompt, code_snippet, option_a, option_b, option_c, option_d, correct_option, explanation " +
                     "FROM questions WHERE quiz_id = ? ORDER BY id ASC";
        try (Connection conn = DBConnection.getConnection();
             PreparedStatement stmt = conn.prepareStatement(sql)) {
            stmt.setInt(1, quizId);
            try (ResultSet rs = stmt.executeQuery()) {
                while (rs.next()) {
                    questions.add(new Question(
                        rs.getInt("id"),
                        rs.getInt("quiz_id"),
                        rs.getString("prompt"),
                        rs.getString("code_snippet"),
                        rs.getString("option_a"),
                        rs.getString("option_b"),
                        rs.getString("option_c"),
                        rs.getString("option_d"),
                        rs.getString("correct_option"),
                        rs.getString("explanation")
                    ));
                }
            }
        }
        return questions;
    }

    public int countQuizzes() throws SQLException {
        String sql = "SELECT COUNT(*) FROM quizzes";
        try (Connection conn = DBConnection.getConnection();
             PreparedStatement stmt = conn.prepareStatement(sql);
             ResultSet rs = stmt.executeQuery()) {
            return rs.next() ? rs.getInt(1) : 0;
        }
    }

    private Quiz mapQuiz(ResultSet rs) throws SQLException {
        return new Quiz(
            rs.getInt("id"),
            rs.getInt("category_id"),
            rs.getString("category_name"),
            rs.getString("title"),
            rs.getString("description"),
            rs.getString("difficulty"),
            rs.getInt("duration_seconds"),
            rs.getBoolean("is_popular"),
            rs.getInt("question_count"),
            rs.getTimestamp("created_at")
        );
    }
}
