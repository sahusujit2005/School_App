package com.school.management.entity;

import java.util.List;

public class Teacher extends User {
    private String teacherId;
    private String qualification;
    private String department;
    private List<String> subjects;
    private List<String> classes;

    // Constructors
    public Teacher() {
        super();
    }

    public Teacher(String name, String email, String password, String department) {
        super(name, email, password, Role.TEACHER);
        this.department = department;
    }

    // Getters and Setters
    public String getTeacherId() {
        return teacherId;
    }

    public void setTeacherId(String teacherId) {
        this.teacherId = teacherId;
    }

    public String getQualification() {
        return qualification;
    }

    public void setQualification(String qualification) {
        this.qualification = qualification;
    }

    public String getDepartment() {
        return department;
    }

    public void setDepartment(String department) {
        this.department = department;
    }

    public List<String> getSubjects() {
        return subjects;
    }

    public void setSubjects(List<String> subjects) {
        this.subjects = subjects;
    }

    public List<String> getClasses() {
        return classes;
    }

    public void setClasses(List<String> classes) {
        this.classes = classes;
    }
}