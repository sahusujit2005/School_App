package com.school.management.repository;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.concurrent.ConcurrentHashMap;
import java.util.stream.Collectors;

import com.school.management.entity.User;

public class UserRepositoryImpl implements UserRepository {

    private Map<Long, User> userDatabase = new ConcurrentHashMap<>();
    private long idCounter = 1;

    @Override
    public User save(User user) {
        if (user.getId() == null) {
            user.setId(idCounter++);
        }
        userDatabase.put(user.getId(), user);
        return user;
    }

    @Override
    public Optional<User> findById(Long id) {
        return Optional.ofNullable(userDatabase.get(id));
    }

    @Override
    public Optional<User> findByEmail(String email) {
        return userDatabase.values().stream()
                .filter(user -> email.equals(user.getEmail()))
                .findFirst();
    }

    @Override
    public List<User> findAll() {
        return new ArrayList<>(userDatabase.values());
    }

    @Override
    public List<User> findByRole(User.Role role) {
        return userDatabase.values().stream()
                .filter(user -> role.equals(user.getRole()))
                .collect(Collectors.toList());
    }

    @Override
    public void deleteById(Long id) {
        userDatabase.remove(id);
    }

    @Override
    public boolean existsByEmail(String email) {
        return userDatabase.values().stream()
                .anyMatch(user -> email.equals(user.getEmail()));
    }
}