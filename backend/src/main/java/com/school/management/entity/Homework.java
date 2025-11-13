package com.school.management.entity;

import java.time.LocalDate;

public class Homework {
    private Long id;
    private String title;
    private String description;
    private String className;
    private String subject;
    private LocalDate assignedDate;
    private LocalDate dueDate;
    private String teacherName;

    // Constructors
    public Homework() {
    }

    public Homework(String title, String description, String className, String subject, LocalDate dueDate) {
        this.title = title;
        this.description = description;
        this.className = className;
        this.subject = subject;
        this.assignedDate = LocalDate.now();
        this.dueDate = dueDate;
    }

    // Getters and Setters
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getClassName() {
        return className;
    }

    public void setClassName(String className) {
        this.className = className;
    }

    public String getSubject() {
        return subject;
    }

    public void setSubject(String subject) {
        this.subject = subject;
    }

    public LocalDate getAssignedDate() {
        return assignedDate;
    }

    public void setAssignedDate(LocalDate assignedDate) {
        this.assignedDate = assignedDate;
    }

    public LocalDate getDueDate() {
        return dueDate;
    }

    public void setDueDate(LocalDate dueDate) {
        this.dueDate = dueDate;
    }

    public String getTeacherName() {
        return teacherName;
    }

    public void setTeacherName(String teacherName) {
        this.teacherName = teacherName;
    }
}