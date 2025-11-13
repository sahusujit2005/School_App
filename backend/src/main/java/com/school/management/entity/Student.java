package com.school.management.entity;

public class Student extends User {
    private String studentId;
    private String className;
    private String section;
    private String parentName;
    private String parentContact;

    // Constructors
    public Student() {
        super();
    }

    public Student(String name, String email, String password, String className) {
        super(name, email, password, Role.STUDENT);
        this.className = className;
    }

    // Getters and Setters
    public String getStudentId() {
        return studentId;
    }

    public void setStudentId(String studentId) {
        this.studentId = studentId;
    }

    public String getClassName() {
        return className;
    }

    public void setClassName(String className) {
        this.className = className;
    }

    public String getSection() {
        return section;
    }

    public void setSection(String section) {
        this.section = section;
    }

    public String getParentName() {
        return parentName;
    }

    public void setParentName(String parentName) {
        this.parentName = parentName;
    }

    public String getParentContact() {
        return parentContact;
    }

    public void setParentContact(String parentContact) {
        this.parentContact = parentContact;
    }
}