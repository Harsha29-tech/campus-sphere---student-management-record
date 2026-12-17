package com.quizmaster.model;

import java.sql.Timestamp;

public class QuizAttempt extends BaseEntity {
    private int userId;
    private int quizId;
    private String quizTitle;
    private String categoryName;
    private int score;
    private int totalQuestions;
    private double percentage;
    private int timeTakenSeconds;

    public QuizAttempt() {
        super();
    }

    public QuizAttempt(int userId, int quizId, int score, int totalQuestions, int timeTakenSeconds) {
        super();
        this.userId = userId;
        this.quizId = quizId;
        this.score = score;
        this.totalQuestions = totalQuestions;
        this.percentage = totalQuestions > 0 ? Math.round((score * 10000.0) / totalQuestions) / 100.0 : 0.0;
        this.timeTakenSeconds = timeTakenSeconds;
    }

    public QuizAttempt(int id, int userId, int quizId, String quizTitle, String categoryName,
                       int score, int totalQuestions, double percentage, int timeTakenSeconds, Timestamp completedAt) {
        super(id, completedAt);
        this.userId = userId;
        this.quizId = quizId;
        this.quizTitle = quizTitle;
        this.categoryName = categoryName;
        this.score = score;
        this.totalQuestions = totalQuestions;
        this.percentage = percentage;
        this.timeTakenSeconds = timeTakenSeconds;
    }

    public int getUserId() { return userId; }
    public void setUserId(int userId) { this.userId = userId; }

    public int getQuizId() { return quizId; }
    public void setQuizId(int quizId) { this.quizId = quizId; }

    public String getQuizTitle() { return quizTitle; }
    public void setQuizTitle(String quizTitle) { this.quizTitle = quizTitle; }

    public String getCategoryName() { return categoryName; }
    public void setCategoryName(String categoryName) { this.categoryName = categoryName; }

    public int getScore() { return score; }
    public void setScore(int score) { this.score = score; }

    public int getTotalQuestions() { return totalQuestions; }
    public void setTotalQuestions(int totalQuestions) { this.totalQuestions = totalQuestions; }

    public double getPercentage() { return percentage; }
    public void setPercentage(double percentage) { this.percentage = percentage; }

    public int getTimeTakenSeconds() { return timeTakenSeconds; }
    public void setTimeTakenSeconds(int timeTakenSeconds) { this.timeTakenSeconds = timeTakenSeconds; }

    @Override
    public String getEntitySummary() {
        return "Attempt[" + quizTitle + ": " + score + "/" + totalQuestions + " (" + percentage + "%)]";
    }
}
