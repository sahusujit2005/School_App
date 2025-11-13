package com.school.management.entity;

import java.time.LocalDate;

public class Notice {
    private Long id;
    private String title;
    private String content;
    private String author;
    private LocalDate date;
    private Priority priority;

    // Constructors
    public Notice() {
    }

    public Notice(String title, String content, String author, Priority priority) {
        this.title = title;
        this.content = content;
        this.author = author;
        this.date = LocalDate.now();
        this.priority = priority;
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

    public String getContent() {
        return content;
    }

    public void setContent(String content) {
        this.content = content;
    }

    public String getAuthor() {
        return author;
    }

    public void setAuthor(String author) {
        this.author = author;
    }

    public LocalDate getDate() {
        return date;
    }

    public void setDate(LocalDate date) {
        this.date = date;
    }

    public Priority getPriority() {
        return priority;
    }

    public void setPriority(Priority priority) {
        this.priority = priority;
    }

    // Priority enum
    public enum Priority {
        LOW, MEDIUM, HIGH
    }
}