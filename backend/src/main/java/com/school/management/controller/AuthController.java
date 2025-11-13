package com.school.management.controller;

import java.util.HashMap;
import java.util.Map;
import java.util.Optional;

import com.school.management.entity.User;
import com.school.management.service.JwtTokenProvider;
import com.school.management.service.UserService;

public class AuthController {

    private UserService userService;
    private JwtTokenProvider tokenProvider;

    public AuthController(UserService userService, JwtTokenProvider tokenProvider) {
        this.userService = userService;
        this.tokenProvider = tokenProvider;
    }

    public Map<String, Object> authenticateUser(String email, String password) {
        Optional<User> userOptional = userService.authenticateUser(email, password);

        if (userOptional.isPresent()) {
            User user = userOptional.get();
            String jwt = tokenProvider.generateToken(user.getEmail());

            Map<String, Object> response = new HashMap<>();
            response.put("token", jwt);
            response.put("user", user);

            return response;
        } else {
            Map<String, Object> response = new HashMap<>();
            response.put("error", "Invalid credentials");
            return response;
        }
    }

    public Object registerUser(User user) {
        if (userService.existsByEmail(user.getEmail())) {
            Map<String, Object> response = new HashMap<>();
            response.put("error", "Email is already taken!");
            return response;
        }

        User registeredUser = userService.registerUser(user);
        return registeredUser;
    }
}