package com.campussphere.model;

import java.sql.Timestamp;

/**
 * Student entity inheriting from Person, demonstrating constructors,
 * encapsulation, method overloading, and JSON serialization.
 */
public class Student extends Person {
    private String usn;
    private String department;
    private String yearSemester;
    private String phone;
    private String address;
    private Timestamp createdAt;

    public Student() {
        super();
    }

    public Student(String usn, String fullName, String department, String yearSemester,
                   String email, String phone, String address) {
        super(fullName, email);
        this.usn = usn != null ? usn.trim().toUpperCase() : "";
        this.department = department;
        this.yearSemester = yearSemester;
        this.phone = phone;
        this.address = address;
    }

    public Student(int id, String usn, String fullName, String department, String yearSemester,
                   String email, String phone, String address, Timestamp createdAt) {
        super(id, fullName, email);
        this.usn = usn != null ? usn.trim().toUpperCase() : "";
        this.department = department;
        this.yearSemester = yearSemester;
        this.phone = phone;
        this.address = address;
        this.createdAt = createdAt;
    }

    public String getUsn() { return usn; }
    public void setUsn(String usn) { this.usn = usn != null ? usn.trim().toUpperCase() : ""; }

    public String getDepartment() { return department; }
    public void setDepartment(String department) { this.department = department; }

    public String getYearSemester() { return yearSemester; }
    public void setYearSemester(String yearSemester) { this.yearSemester = yearSemester; }

    public String getPhone() { return phone; }
    public void setPhone(String phone) { this.phone = phone; }

    public String getAddress() { return address; }
    public void setAddress(String address) { this.address = address; }

    public Timestamp getCreatedAt() { return createdAt; }
    public void setCreatedAt(Timestamp createdAt) { this.createdAt = createdAt; }

    /**
     * Method Overloading #1: matches query against name or USN.
     */
    public boolean matchesQuery(String query) {
        if (query == null || query.isBlank()) return true;
        String q = query.trim().toLowerCase();
        return getFullName().toLowerCase().contains(q) || usn.toLowerCase().contains(q);
    }

    /**
     * Method Overloading #2: matches query plus department filter.
     */
    public boolean matchesQuery(String query, String departmentFilter) {
        boolean deptMatch = departmentFilter == null || departmentFilter.isBlank()
                || "all".equalsIgnoreCase(departmentFilter)
                || department.equalsIgnoreCase(departmentFilter);
        return deptMatch && matchesQuery(query);
    }

    @Override
    public String getDisplayBadge() {
        return usn + " - " + getFullName() + " (" + department + ")";
    }

    public String toJson() {
        return "{"
            + "\"id\":" + getId() + ","
            + "\"usn\":\"" + escapeJson(usn) + "\","
            + "\"fullName\":\"" + escapeJson(getFullName()) + "\","
            + "\"department\":\"" + escapeJson(department) + "\","
            + "\"yearSemester\":\"" + escapeJson(yearSemester) + "\","
            + "\"email\":\"" + escapeJson(getEmail()) + "\","
            + "\"phone\":\"" + escapeJson(phone) + "\","
            + "\"address\":\"" + escapeJson(address) + "\","
            + "\"createdAt\":\"" + (createdAt != null ? createdAt.toInstant().toString() : "") + "\""
            + "}";
    }

    public static String escapeJson(String value) {
        if (value == null) return "";
        return value.replace("\\", "\\\\")
                    .replace("\"", "\\\"")
                    .replace("\n", "\\n")
                    .replace("\r", "");
    }
}
