package com.school.management.service;

import java.util.List;
import java.util.Optional;

import com.school.management.entity.User;

public interface UserService {
    User registerUser(User user);

    Optional<User> authenticateUser(String email, String password);

    Optional<User> findById(Long id);

    Optional<User> findByEmail(String email);

    List<User> findAll();

    List<User> findByRole(User.Role role);

    User updateUser(User user);

    void deleteUser(Long id);

    boolean existsByEmail(String email);
}