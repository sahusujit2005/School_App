package com.school.management.repository;

import java.util.List;
import java.util.Optional;

import com.school.management.entity.User;

public interface UserRepository {
    User save(User user);

    Optional<User> findById(Long id);

    Optional<User> findByEmail(String email);

    List<User> findAll();

    List<User> findByRole(User.Role role);

    void deleteById(Long id);

    boolean existsByEmail(String email);
}