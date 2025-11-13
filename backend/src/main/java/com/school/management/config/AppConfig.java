package com.school.management.config;

import com.school.management.repository.StudentRepository;
import com.school.management.repository.StudentRepositoryImpl;
import com.school.management.repository.TeacherRepository;
import com.school.management.repository.TeacherRepositoryImpl;
import com.school.management.repository.UserRepository;
import com.school.management.repository.UserRepositoryImpl;
import com.school.management.service.JwtTokenProvider;
import com.school.management.service.UserService;
import com.school.management.service.UserServiceImpl;

public class AppConfig {

    // Repositories
    private UserRepository userRepository = new UserRepositoryImpl();
    private StudentRepository studentRepository = new StudentRepositoryImpl();
    private TeacherRepository teacherRepository = new TeacherRepositoryImpl();

    // Services
    private UserService userService = new UserServiceImpl(userRepository);
    private JwtTokenProvider jwtTokenProvider = new JwtTokenProvider();

    // Getters for dependencies
    public UserRepository getUserRepository() {
        return userRepository;
    }

    public StudentRepository getStudentRepository() {
        return studentRepository;
    }

    public TeacherRepository getTeacherRepository() {
        return teacherRepository;
    }

    public UserService getUserService() {
        return userService;
    }

    public JwtTokenProvider getJwtTokenProvider() {
        return jwtTokenProvider;
    }
}