package com.campussphere.model;

/**
 * Abstract Person superclass demonstrating OOP abstraction, encapsulation,
 * constructors, and inheritance across Student and AdminUser models.
 */
public abstract class Person {
    private int id;
    private String fullName;
    private String email;

    public Person() {
    }

    public Person(String fullName, String email) {
        this.fullName = fullName;
        this.email = email;
    }

    public Person(int id, String fullName, String email) {
        this.id = id;
        this.fullName = fullName;
        this.email = email;
    }

    public int getId() {
        return id;
    }

    public void setId(int id) {
        this.id = id;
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

    public abstract String getDisplayBadge();
}
