package com.school.management.entity;

import java.time.LocalDate;
import java.util.List;

public class Attendance {
    private Long id;
    private String className;
    private LocalDate date;
    private List<AttendanceRecord> records;

    // Constructors
    public Attendance() {
    }

    public Attendance(String className, LocalDate date) {
        this.className = className;
        this.date = date;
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

    public LocalDate getDate() {
        return date;
    }

    public void setDate(LocalDate date) {
        this.date = date;
    }

    public List<AttendanceRecord> getRecords() {
        return records;
    }

    public void setRecords(List<AttendanceRecord> records) {
        this.records = records;
    }

    // Inner class for attendance records
    public static class AttendanceRecord {
        private String studentId;
        private String studentName;
        private Status status;

        public AttendanceRecord() {
        }

        public AttendanceRecord(String studentId, String studentName, Status status) {
            this.studentId = studentId;
            this.studentName = studentName;
            this.status = status;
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

        public Status getStatus() {
            return status;
        }

        public void setStatus(Status status) {
            this.status = status;
        }

        // Status enum
        public enum Status {
            PRESENT, ABSENT, LATE
        }
    }
}