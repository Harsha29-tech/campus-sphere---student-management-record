package com.campussphere.model;

/**
 * AdminUser entity inheriting from Person.
 */
public class AdminUser extends Person {
    private String username;
    private String role;

    public AdminUser(int id, String username, String fullName, String email, String role) {
        super(id, fullName, email);
        this.username = username;
        this.role = role;
    }

    public String getUsername() { return username; }
    public String getRole() { return role; }

    @Override
    public String getDisplayBadge() {
        return getFullName() + " · " + role;
    }
}
