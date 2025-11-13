package com.school.management.repository;

import java.util.List;
import java.util.Optional;

import com.school.management.entity.Teacher;

public interface TeacherRepository {
    Teacher save(Teacher teacher);

    Optional<Teacher> findById(Long id);

    Optional<Teacher> findByEmail(String email);

    Optional<Teacher> findByTeacherId(String teacherId);

    List<Teacher> findAll();

    List<Teacher> findByDepartment(String department);

    List<Teacher> findBySubject(String subject);

    void deleteById(Long id);

    boolean existsByEmail(String email);

    boolean existsByTeacherId(String teacherId);
}