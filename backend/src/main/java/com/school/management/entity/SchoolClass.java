package com.school.management.entity;

public class SchoolClass {
    private Long id;
    private String className;
    private String section;
    private int strength;
    private String teacherName;
    private String subject;

    // Constructors
    public SchoolClass() {
    }

    public SchoolClass(String className, String section, String teacherName, String subject) {
        this.className = className;
        this.section = section;
        this.teacherName = teacherName;
        this.subject = subject;
    }

    // Getters and Setters
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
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

    public int getStrength() {
        return strength;
    }

    public void setStrength(int strength) {
        this.strength = strength;
    }

    public String getTeacherName() {
        return teacherName;
    }

    public void setTeacherName(String teacherName) {
        this.teacherName = teacherName;
    }

    public String getSubject() {
        return subject;
    }

    public void setSubject(String subject) {
        this.subject = subject;
    }
}