package com.quizmaster.dao;

import com.quizmaster.model.LeaderboardEntry;
import com.quizmaster.model.QuizAttempt;
import com.quizmaster.util.DBConnection;

import java.sql.*;
import java.util.ArrayList;
import java.util.List;

public class AttemptDAO {

    public boolean saveAttempt(QuizAttempt attempt) throws SQLException {
        String sql = "INSERT INTO quiz_attempts (user_id, quiz_id, score, total_questions, percentage, time_taken_seconds) " +
                     "VALUES (?, ?, ?, ?, ?, ?)";
        try (Connection conn = DBConnection.getConnection();
             PreparedStatement stmt = conn.prepareStatement(sql, Statement.RETURN_GENERATED_KEYS)) {
            stmt.setInt(1, attempt.getUserId());
            stmt.setInt(2, attempt.getQuizId());
            stmt.setInt(3, attempt.getScore());
            stmt.setInt(4, attempt.getTotalQuestions());
            stmt.setDouble(5, attempt.getPercentage());
            stmt.setInt(6, attempt.getTimeTakenSeconds());
            int rows = stmt.executeUpdate();
            if (rows > 0) {
                try (ResultSet keys = stmt.getGeneratedKeys()) {
                    if (keys.next()) {
                        attempt.setId(keys.getInt(1));
                    }
                }
                return true;
            }
            return false;
        }
    }

    public List<QuizAttempt> getUserAttempts(int userId) throws SQLException {
        List<QuizAttempt> attempts = new ArrayList<>();
        String sql = "SELECT a.id, a.user_id, a.quiz_id, q.title AS quiz_title, c.name AS category_name, " +
                     "a.score, a.total_questions, a.percentage, a.time_taken_seconds, a.completed_at " +
                     "FROM quiz_attempts a " +
                     "JOIN quizzes q ON a.quiz_id = q.id " +
                     "JOIN categories c ON q.category_id = c.id " +
                     "WHERE a.user_id = ? ORDER BY a.completed_at DESC";
        try (Connection conn = DBConnection.getConnection();
             PreparedStatement stmt = conn.prepareStatement(sql)) {
            stmt.setInt(1, userId);
            try (ResultSet rs = stmt.executeQuery()) {
                while (rs.next()) {
                    attempts.add(new QuizAttempt(
                        rs.getInt("id"),
                        rs.getInt("user_id"),
                        rs.getInt("quiz_id"),
                        rs.getString("quiz_title"),
                        rs.getString("category_name"),
                        rs.getInt("score"),
                        rs.getInt("total_questions"),
                        rs.getDouble("percentage"),
                        rs.getInt("time_taken_seconds"),
                        rs.getTimestamp("completed_at")
                    ));
                }
            }
        }
        return attempts;
    }

    public List<LeaderboardEntry> getLeaderboard(String categorySlug, int limit) throws SQLException {
        List<LeaderboardEntry> entries = new ArrayList<>();
        boolean filtered = categorySlug != null && !categorySlug.isEmpty() && !"all".equalsIgnoreCase(categorySlug);
        StringBuilder sql = new StringBuilder(
            "SELECT u.id, u.full_name, u.username, " +
            "COUNT(a.id) AS quizzes_taken, " +
            "COALESCE(SUM(a.score * 10), 0) AS total_points, " +
            "COALESCE(ROUND(AVG(a.percentage), 1), 0) AS avg_accuracy " +
            "FROM users u " +
            "JOIN quiz_attempts a ON u.id = a.user_id " +
            "JOIN quizzes q ON a.quiz_id = q.id " +
            "JOIN categories c ON q.category_id = c.id "
        );
        if (filtered) {
            sql.append("WHERE c.slug = ? ");
        }
        sql.append("GROUP BY u.id, u.full_name, u.username ");
        sql.append("ORDER BY total_points DESC, avg_accuracy DESC LIMIT ?");

        try (Connection conn = DBConnection.getConnection();
             PreparedStatement stmt = conn.prepareStatement(sql.toString())) {
            int paramIndex = 1;
            if (filtered) {
                stmt.setString(paramIndex++, categorySlug);
            }
            stmt.setInt(paramIndex, limit);
            try (ResultSet rs = stmt.executeQuery()) {
                int rank = 1;
                while (rs.next()) {
                    entries.add(new LeaderboardEntry(
                        rank++,
                        rs.getInt("id"),
                        rs.getString("full_name"),
                        rs.getString("username"),
                        rs.getInt("quizzes_taken"),
                        rs.getInt("total_points"),
                        rs.getDouble("avg_accuracy")
                    ));
                }
            }
        }
        return entries;
    }
}
