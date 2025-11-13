package com.school.management.repository;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.concurrent.ConcurrentHashMap;
import java.util.stream.Collectors;

import com.school.management.entity.Teacher;

public class TeacherRepositoryImpl implements TeacherRepository {

    private Map<Long, Teacher> teacherDatabase = new ConcurrentHashMap<>();
    private long idCounter = 1;

    @Override
    public Teacher save(Teacher teacher) {
        if (teacher.getId() == null) {
            teacher.setId(idCounter++);
        }
        teacherDatabase.put(teacher.getId(), teacher);
        return teacher;
    }

    @Override
    public Optional<Teacher> findById(Long id) {
        return Optional.ofNullable(teacherDatabase.get(id));
    }

    @Override
    public Optional<Teacher> findByEmail(String email) {
        return teacherDatabase.values().stream()
                .filter(teacher -> email.equals(teacher.getEmail()))
                .findFirst();
    }

    @Override
    public Optional<Teacher> findByTeacherId(String teacherId) {
        return teacherDatabase.values().stream()
                .filter(teacher -> teacherId.equals(teacher.getTeacherId()))
                .findFirst();
    }

    @Override
    public List<Teacher> findAll() {
        return new ArrayList<>(teacherDatabase.values());
    }

    @Override
    public List<Teacher> findByDepartment(String department) {
        return teacherDatabase.values().stream()
                .filter(teacher -> department.equals(teacher.getDepartment()))
                .collect(Collectors.toList());
    }

    @Override
    public List<Teacher> findBySubject(String subject) {
        return teacherDatabase.values().stream()
                .filter(teacher -> teacher.getSubjects() != null &&
                        teacher.getSubjects().contains(subject))
                .collect(Collectors.toList());
    }

    @Override
    public void deleteById(Long id) {
        teacherDatabase.remove(id);
    }

    @Override
    public boolean existsByEmail(String email) {
        return teacherDatabase.values().stream()
                .anyMatch(teacher -> email.equals(teacher.getEmail()));
    }

    @Override
    public boolean existsByTeacherId(String teacherId) {
        return teacherDatabase.values().stream()
                .anyMatch(teacher -> teacherId.equals(teacher.getTeacherId()));
    }
}