package com.quizmaster.model;

import java.sql.Timestamp;

/**
 * Abstract base entity demonstrating OOP inheritance, encapsulation,
 * constructors, and polymorphic summary methods across all domain models.
 */
public abstract class BaseEntity {
    private int id;
    private Timestamp createdAt;

    public BaseEntity() {
        this.createdAt = new Timestamp(System.currentTimeMillis());
    }

    public BaseEntity(int id) {
        this();
        this.id = id;
    }

    public BaseEntity(int id, Timestamp createdAt) {
        this.id = id;
        this.createdAt = createdAt;
    }

    public int getId() {
        return id;
    }

    public void setId(int id) {
        this.id = id;
    }

    public Timestamp getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(Timestamp createdAt) {
        this.createdAt = createdAt;
    }

    public abstract String getEntitySummary();
}
