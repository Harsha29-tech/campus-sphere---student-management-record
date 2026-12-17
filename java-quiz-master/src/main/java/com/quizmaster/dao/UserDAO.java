package com.quizmaster.dao;

import com.quizmaster.model.User;
import com.quizmaster.util.DBConnection;
import com.quizmaster.util.PasswordUtil;

import java.sql.*;
import java.util.Optional;

public class UserDAO {

    public boolean registerUser(User user) throws SQLException {
        String sql = "INSERT INTO users (full_name, email, username, password_hash, salt, bio, preferred_subject) " +
                     "VALUES (?, ?, ?, ?, ?, ?, ?)";
        try (Connection conn = DBConnection.getConnection();
             PreparedStatement stmt = conn.prepareStatement(sql, Statement.RETURN_GENERATED_KEYS)) {
            stmt.setString(1, user.getFullName());
            stmt.setString(2, user.getEmail());
            stmt.setString(3, user.getUsername());
            stmt.setString(4, user.getPasswordHash());
            stmt.setString(5, user.getSalt());
            stmt.setString(6, user.getBio());
            stmt.setString(7, user.getPreferredSubject());
            int affected = stmt.executeUpdate();
            if (affected > 0) {
                try (ResultSet keys = stmt.getGeneratedKeys()) {
                    if (keys.next()) {
                        user.setId(keys.getInt(1));
                    }
                }
                return true;
            }
            return false;
        }
    }

    public Optional<User> authenticate(String identifier, String plainPassword) throws SQLException {
        String sql = "SELECT id, full_name, email, username, password_hash, salt, bio, preferred_subject, created_at " +
                     "FROM users WHERE username = ? OR email = ?";
        try (Connection conn = DBConnection.getConnection();
             PreparedStatement stmt = conn.prepareStatement(sql)) {
            stmt.setString(1, identifier.trim());
            stmt.setString(2, identifier.trim().toLowerCase());
            try (ResultSet rs = stmt.executeQuery()) {
                if (rs.next()) {
                    String hash = rs.getString("password_hash");
                    String salt = rs.getString("salt");
                    if (PasswordUtil.verifyPassword(plainPassword, salt, hash)) {
                        User user = new User(
                            rs.getInt("id"),
                            rs.getString("full_name"),
                            rs.getString("email"),
                            rs.getString("username"),
                            rs.getString("bio"),
                            rs.getString("preferred_subject"),
                            rs.getTimestamp("created_at")
                        );
                        return Optional.of(user);
                    }
                }
            }
        }
        return Optional.empty();
    }

    public boolean existsByUsernameOrEmail(String username, String email) throws SQLException {
        String sql = "SELECT COUNT(*) FROM users WHERE username = ? OR email = ?";
        try (Connection conn = DBConnection.getConnection();
             PreparedStatement stmt = conn.prepareStatement(sql)) {
            stmt.setString(1, username.trim());
            stmt.setString(2, email.trim().toLowerCase());
            try (ResultSet rs = stmt.executeQuery()) {
                return rs.next() && rs.getInt(1) > 0;
            }
        }
    }

    public Optional<User> findByEmail(String email) throws SQLException {
        String sql = "SELECT id, full_name, email, username, bio, preferred_subject, created_at FROM users WHERE email = ?";
        try (Connection conn = DBConnection.getConnection();
             PreparedStatement stmt = conn.prepareStatement(sql)) {
            stmt.setString(1, email.trim().toLowerCase());
            try (ResultSet rs = stmt.executeQuery()) {
                if (rs.next()) {
                    return Optional.of(new User(
                        rs.getInt("id"),
                        rs.getString("full_name"),
                        rs.getString("email"),
                        rs.getString("username"),
                        rs.getString("bio"),
                        rs.getString("preferred_subject"),
                        rs.getTimestamp("created_at")
                    ));
                }
            }
        }
        return Optional.empty();
    }

    public boolean updateProfile(int userId, String fullName, String email, String bio, String preferredSubject) throws SQLException {
        String sql = "UPDATE users SET full_name = ?, email = ?, bio = ?, preferred_subject = ? WHERE id = ?";
        try (Connection conn = DBConnection.getConnection();
             PreparedStatement stmt = conn.prepareStatement(sql)) {
            stmt.setString(1, fullName.trim());
            stmt.setString(2, email.trim().toLowerCase());
            stmt.setString(3, bio != null ? bio.trim() : "");
            stmt.setString(4, preferredSubject);
            stmt.setInt(5, userId);
            return stmt.executeUpdate() > 0;
        }
    }

    public boolean updatePasswordByEmail(String email, String newPlainPassword) throws SQLException {
        String salt = PasswordUtil.generateSalt();
        String hash = PasswordUtil.hashPassword(newPlainPassword, salt);
        String sql = "UPDATE users SET password_hash = ?, salt = ? WHERE email = ?";
        try (Connection conn = DBConnection.getConnection();
             PreparedStatement stmt = conn.prepareStatement(sql)) {
            stmt.setString(1, hash);
            stmt.setString(2, salt);
            stmt.setString(3, email.trim().toLowerCase());
            return stmt.executeUpdate() > 0;
        }
    }

    public int countParticipants() throws SQLException {
        String sql = "SELECT COUNT(*) FROM users";
        try (Connection conn = DBConnection.getConnection();
             PreparedStatement stmt = conn.prepareStatement(sql);
             ResultSet rs = stmt.executeQuery()) {
            return rs.next() ? rs.getInt(1) : 0;
        }
    }
}
