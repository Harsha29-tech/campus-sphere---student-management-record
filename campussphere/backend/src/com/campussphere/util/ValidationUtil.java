package com.campussphere.util;

import com.campussphere.model.Student;
import java.util.regex.Pattern;

/**
 * Static validation utility demonstrating static methods and method overloading.
 */
public class ValidationUtil {
    private static final Pattern USN_PATTERN = Pattern.compile("^[A-Z0-9]{6,15}$");
    private static final Pattern EMAIL_PATTERN = Pattern.compile("^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$");
    private static final Pattern PHONE_PATTERN = Pattern.compile("^[0-9]{10,15}$");

    private ValidationUtil() {}

    public static boolean isNonEmpty(String value) {
        return value != null && !value.trim().isEmpty();
    }

    /**
     * Overloaded validate(String, Pattern) helper.
     */
    public static boolean validate(String value, Pattern pattern) {
        return isNonEmpty(value) && pattern.matcher(value.trim()).matches();
    }

    /**
     * Overloaded validate(Student) returning error message or null if valid.
     */
    public static String validate(Student student) {
        if (student == null) return "Student record cannot be empty.";
        if (!validate(student.getUsn(), USN_PATTERN)) {
            return "Invalid USN format. Use 6-15 alphanumeric characters (e.g. 1CS23CS001).";
        }
        if (!isNonEmpty(student.getFullName()) || student.getFullName().length() < 2) {
            return "Student full name is required.";
        }
        if (!isNonEmpty(student.getDepartment())) {
            return "Department / Branch is required.";
        }
        if (!isNonEmpty(student.getYearSemester())) {
            return "Year / Semester is required.";
        }
        if (!validate(student.getEmail(), EMAIL_PATTERN)) {
            return "Please provide a valid email address.";
        }
        String digitsPhone = student.getPhone() != null ? student.getPhone().replaceAll("[^0-9]", "") : "";
        if (!validate(digitsPhone, PHONE_PATTERN)) {
            return "Phone number must contain 10 to 15 digits.";
        }
        if (!isNonEmpty(student.getAddress())) {
            return "Residential address is required.";
        }
        return null;
    }
}
