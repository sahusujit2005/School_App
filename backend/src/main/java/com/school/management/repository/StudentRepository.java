package com.school.management.repository;

import java.util.List;
import java.util.Optional;

import com.school.management.entity.Student;

public interface StudentRepository {
    Student save(Student student);

    Optional<Student> findById(Long id);

    Optional<Student> findByEmail(String email);

    Optional<Student> findByStudentId(String studentId);

    List<Student> findAll();

    List<Student> findByClassName(String className);

    void deleteById(Long id);

    boolean existsByEmail(String email);

    boolean existsByStudentId(String studentId);
}