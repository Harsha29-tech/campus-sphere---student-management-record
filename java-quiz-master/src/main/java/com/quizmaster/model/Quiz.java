package com.quizmaster.model;

import java.sql.Timestamp;

public class Quiz extends BaseEntity {
    private int categoryId;
    private String categoryName;
    private String title;
    private String description;
    private String difficulty;
    private int durationSeconds;
    private boolean popular;
    private int questionCount;

    public Quiz() {
        super();
    }

    public Quiz(int id, int categoryId, String categoryName, String title, String description,
                String difficulty, int durationSeconds, boolean popular, int questionCount, Timestamp createdAt) {
        super(id, createdAt);
        this.categoryId = categoryId;
        this.categoryName = categoryName;
        this.title = title;
        this.description = description;
        this.difficulty = difficulty;
        this.durationSeconds = durationSeconds;
        this.popular = popular;
        this.questionCount = questionCount;
    }

    public int getCategoryId() { return categoryId; }
    public void setCategoryId(int categoryId) { this.categoryId = categoryId; }

    public String getCategoryName() { return categoryName; }
    public void setCategoryName(String categoryName) { this.categoryName = categoryName; }

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public String getDifficulty() { return difficulty; }
    public void setDifficulty(String difficulty) { this.difficulty = difficulty; }

    public int getDurationSeconds() { return durationSeconds; }
    public void setDurationSeconds(int durationSeconds) { this.durationSeconds = durationSeconds; }

    public boolean isPopular() { return popular; }
    public void setPopular(boolean popular) { this.popular = popular; }

    public int getQuestionCount() { return questionCount; }
    public void setQuestionCount(int questionCount) { this.questionCount = questionCount; }

    public int getDurationMinutes() {
        return Math.max(1, durationSeconds / 60);
    }

    @Override
    public String getEntitySummary() {
        return "Quiz[" + title + " | " + difficulty + " | " + questionCount + " questions]";
    }
}
