package com.school.management.service;

import java.util.Date;

public class JwtTokenProvider {

    private String jwtSecret = "SchoolManagementSecretKey";
    private int jwtExpirationInMs = 604800000; // 7 days

    public String generateToken(String email) {
        Date now = new Date();
        Date expiryDate = new Date(now.getTime() + jwtExpirationInMs);

        // In a real implementation, you would use a JWT library like JJWT
        // For now, we'll return a simple string representation
        return "eyJhbGciOiJIUzUxMiJ9." + email + "." + expiryDate.getTime();
    }

    public String getUserIdFromJWT(String token) {
        // In a real implementation, you would parse the JWT token
        // For now, we'll extract the email from our simple token format
        if (token != null && token.contains(".")) {
            String[] parts = token.split("\\.");
            if (parts.length >= 2) {
                return parts[1];
            }
        }
        return null;
    }

    public boolean validateToken(String authToken) {
        // In a real implementation, you would validate the JWT token
        // For now, we'll do a simple check
        try {
            if (authToken == null || !authToken.startsWith("eyJhbGciOiJIUzUxMiJ9.")) {
                return false;
            }

            String[] parts = authToken.split("\\.");
            if (parts.length < 3) {
                return false;
            }

            long expiryTime = Long.parseLong(parts[2]);
            return expiryTime > System.currentTimeMillis();
        } catch (Exception ex) {
            return false;
        }
    }
}