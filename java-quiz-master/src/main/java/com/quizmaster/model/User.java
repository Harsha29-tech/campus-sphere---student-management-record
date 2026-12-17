package com.quizmaster.model;

import java.sql.Timestamp;

public class User extends BaseEntity {
    private String fullName;
    private String email;
    private String username;
    private String passwordHash;
    private String salt;
    private String bio;
    private String preferredSubject;

    public User() {
        super();
    }

    public User(String fullName, String email, String username, String passwordHash, String salt) {
        super();
        this.fullName = fullName;
        this.email = email;
        this.username = username;
        this.passwordHash = passwordHash;
        this.salt = salt;
        this.bio = "";
        this.preferredSubject = "Java Programming";
    }

    public User(int id, String fullName, String email, String username, String bio, String preferredSubject, Timestamp createdAt) {
        super(id, createdAt);
        this.fullName = fullName;
        this.email = email;
        this.username = username;
        this.bio = bio;
        this.preferredSubject = preferredSubject;
    }

    public String getFullName() {
        return fullName;
    }

    public void setFullName(String fullName) {
        this.fullName = fullName != null ? fullName.trim() : "";
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email != null ? email.trim().toLowerCase() : "";
    }

    public String getUsername() {
        return username;
    }

    public void setUsername(String username) {
        this.username = username != null ? username.trim() : "";
    }

    public String getPasswordHash() {
        return passwordHash;
    }

    public void setPasswordHash(String passwordHash) {
        this.passwordHash = passwordHash;
    }

    public String getSalt() {
        return salt;
    }

    public void setSalt(String salt) {
        this.salt = salt;
    }

    public String getBio() {
        return bio;
    }

    public void setBio(String bio) {
        this.bio = bio != null ? bio.trim() : "";
    }

    public String getPreferredSubject() {
        return preferredSubject;
    }

    public void setPreferredSubject(String preferredSubject) {
        this.preferredSubject = preferredSubject;
    }

    public String getInitials() {
        if (fullName == null || fullName.isEmpty()) return "QM";
        String[] parts = fullName.trim().split("\\s+");
        if (parts.length == 1) return parts[0].substring(0, 1).toUpperCase();
        return (parts[0].substring(0, 1) + parts[parts.length - 1].substring(0, 1)).toUpperCase();
    }

    @Override
    public String getEntitySummary() {
        return "User[" + username + " - " + fullName + "]";
    }
}
