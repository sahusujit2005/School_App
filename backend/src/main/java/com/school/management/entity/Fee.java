package com.school.management.entity;

import java.time.LocalDate;
import java.util.List;

public class Fee {
    private Long id;
    private String studentId;
    private String studentName;
    private String className;
    private double totalFees;
    private double paidAmount;
    private double pendingAmount;
    private LocalDate dueDate;
    private List<FeePayment> payments;

    // Constructors
    public Fee() {
    }

    public Fee(String studentId, String studentName, String className, double totalFees) {
        this.studentId = studentId;
        this.studentName = studentName;
        this.className = className;
        this.totalFees = totalFees;
        this.paidAmount = 0.0;
        this.pendingAmount = totalFees;
    }

    // Getters and Setters
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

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

    public String getClassName() {
        return className;
    }

    public void setClassName(String className) {
        this.className = className;
    }

    public double getTotalFees() {
        return totalFees;
    }

    public void setTotalFees(double totalFees) {
        this.totalFees = totalFees;
    }

    public double getPaidAmount() {
        return paidAmount;
    }

    public void setPaidAmount(double paidAmount) {
        this.paidAmount = paidAmount;
        this.pendingAmount = this.totalFees - paidAmount;
    }

    public double getPendingAmount() {
        return pendingAmount;
    }

    public void setPendingAmount(double pendingAmount) {
        this.pendingAmount = pendingAmount;
    }

    public LocalDate getDueDate() {
        return dueDate;
    }

    public void setDueDate(LocalDate dueDate) {
        this.dueDate = dueDate;
    }

    public List<FeePayment> getPayments() {
        return payments;
    }

    public void setPayments(List<FeePayment> payments) {
        this.payments = payments;
    }

    // Inner class for fee payments
    public static class FeePayment {
        private Long id;
        private double amount;
        private LocalDate paymentDate;
        private String paymentMethod;
        private String receiptNumber;

        public FeePayment() {
        }

        public FeePayment(double amount, LocalDate paymentDate, String paymentMethod) {
            this.amount = amount;
            this.paymentDate = paymentDate;
            this.paymentMethod = paymentMethod;
        }

        // Getters and Setters
        public Long getId() {
            return id;
        }

        public void setId(Long id) {
            this.id = id;
        }

        public double getAmount() {
            return amount;
        }

        public void setAmount(double amount) {
            this.amount = amount;
        }

        public LocalDate getPaymentDate() {
            return paymentDate;
        }

        public void setPaymentDate(LocalDate paymentDate) {
            this.paymentDate = paymentDate;
        }

        public String getPaymentMethod() {
            return paymentMethod;
        }

        public void setPaymentMethod(String paymentMethod) {
            this.paymentMethod = paymentMethod;
        }

        public String getReceiptNumber() {
            return receiptNumber;
        }

        public void setReceiptNumber(String receiptNumber) {
            this.receiptNumber = receiptNumber;
        }
    }
}