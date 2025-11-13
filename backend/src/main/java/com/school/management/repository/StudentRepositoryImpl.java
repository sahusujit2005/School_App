package com.school.management.repository;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.concurrent.ConcurrentHashMap;
import java.util.stream.Collectors;

import com.school.management.entity.Student;

public class StudentRepositoryImpl implements StudentRepository {

    private Map<Long, Student> studentDatabase = new ConcurrentHashMap<>();
    private long idCounter = 1;

    @Override
    public Student save(Student student) {
        if (student.getId() == null) {
            student.setId(idCounter++);
        }
        studentDatabase.put(student.getId(), student);
        return student;
    }

    @Override
    public Optional<Student> findById(Long id) {
        return Optional.ofNullable(studentDatabase.get(id));
    }

    @Override
    public Optional<Student> findByEmail(String email) {
        return studentDatabase.values().stream()
                .filter(student -> email.equals(student.getEmail()))
                .findFirst();
    }

    @Override
    public Optional<Student> findByStudentId(String studentId) {
        return studentDatabase.values().stream()
                .filter(student -> studentId.equals(student.getStudentId()))
                .findFirst();
    }

    @Override
    public List<Student> findAll() {
        return new ArrayList<>(studentDatabase.values());
    }

    @Override
    public List<Student> findByClassName(String className) {
        return studentDatabase.values().stream()
                .filter(student -> className.equals(student.getClassName()))
                .collect(Collectors.toList());
    }

    @Override
    public void deleteById(Long id) {
        studentDatabase.remove(id);
    }

    @Override
    public boolean existsByEmail(String email) {
        return studentDatabase.values().stream()
                .anyMatch(student -> email.equals(student.getEmail()));
    }

    @Override
    public boolean existsByStudentId(String studentId) {
        return studentDatabase.values().stream()
                .anyMatch(student -> studentId.equals(student.getStudentId()));
    }
}