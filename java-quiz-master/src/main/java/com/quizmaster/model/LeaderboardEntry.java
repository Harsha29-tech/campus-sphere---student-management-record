package com.quizmaster.model;

public class LeaderboardEntry extends BaseEntity {
    private int rank;
    private String fullName;
    private String username;
    private int quizzesTaken;
    private int totalScore;
    private double averageAccuracy;

    public LeaderboardEntry(int rank, int userId, String fullName, String username,
                            int quizzesTaken, int totalScore, double averageAccuracy) {
        super(userId);
        this.rank = rank;
        this.fullName = fullName;
        this.username = username;
        this.quizzesTaken = quizzesTaken;
        this.totalScore = totalScore;
        this.averageAccuracy = averageAccuracy;
    }

    public int getRank() { return rank; }
    public String getFullName() { return fullName; }
    public String getUsername() { return username; }
    public int getQuizzesTaken() { return quizzesTaken; }
    public int getTotalScore() { return totalScore; }
    public double getAverageAccuracy() { return averageAccuracy; }

    @Override
    public String getEntitySummary() {
        return "#" + rank + " " + fullName + " (" + totalScore + " pts)";
    }
}
