package com.school.management.entity;

import java.time.LocalDate;
import java.util.List;

public class Exam {
    private Long id;
    private String examName;
    private String subject;
    private String className;
    private LocalDate examDate;
    private int maxMarks;
    private List<ExamResult> results;

    // Constructors
    public Exam() {
    }

    public Exam(String examName, String subject, String className, LocalDate examDate, int maxMarks) {
        this.examName = examName;
        this.subject = subject;
        this.className = className;
        this.examDate = examDate;
        this.maxMarks = maxMarks;
    }

    // Getters and Setters
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getExamName() {
        return examName;
    }

    public void setExamName(String examName) {
        this.examName = examName;
    }

    public String getSubject() {
        return subject;
    }

    public void setSubject(String subject) {
        this.subject = subject;
    }

    public String getClassName() {
        return className;
    }

    public void setClassName(String className) {
        this.className = className;
    }

    public LocalDate getExamDate() {
        return examDate;
    }

    public void setExamDate(LocalDate examDate) {
        this.examDate = examDate;
    }

    public int getMaxMarks() {
        return maxMarks;
    }

    public void setMaxMarks(int maxMarks) {
        this.maxMarks = maxMarks;
    }

    public List<ExamResult> getResults() {
        return results;
    }

    public void setResults(List<ExamResult> results) {
        this.results = results;
    }

    // Inner class for exam results
    public static class ExamResult {
        private String studentId;
        private String studentName;
        private int marks;
        private String grade;

        public ExamResult() {
        }

        public ExamResult(String studentId, String studentName, int marks, String grade) {
            this.studentId = studentId;
            this.studentName = studentName;
            this.marks = marks;
            this.grade = grade;
        }

        // Getters and Setters
        public String getStudentId() {
            return studentId;
        }

        public void setStudentId(String studentId) {
            this.studentId = studentId;
        }

        public String getStudentName() {
            return studentName;
        }

        public void setStudentName(String studentName) {
            this.studentName = studentName;
        }

        public int getMarks() {
            return marks;
        }

        public void setMarks(int marks) {
            this.marks = marks;
        }

        public String getGrade() {
            return grade;
        }

        public void setGrade(String grade) {
            this.grade = grade;
        }
    }
}