package com.school.management;

import java.io.IOException;
import java.net.InetSocketAddress;

import com.school.management.controller.ApiController;
import com.sun.net.httpserver.HttpServer;

public class SchoolManagementApplication {

    public static void main(String[] args) {
        try {
            // Create HTTP server on port 8080
            HttpServer server = HttpServer.create(new InetSocketAddress(8080), 0);

            // Create context for API endpoints
            server.createContext("/api", new ApiController());

            // Set executor to default
            server.setExecutor(null);

            // Start the server
            server.start();

            System.out.println("School Management System - Backend Server");
            System.out.println("=========================================");
            System.out.println("Server started on http://localhost:8080");
            System.out.println("API endpoints available at http://localhost:8080/api");
            System.out.println("Available endpoints:");
            System.out.println("  POST /api/auth/login");
            System.out.println("  POST /api/auth/register");
            System.out.println("  GET /api/users");
            System.out.println("Press Ctrl+C to stop the server");

        } catch (IOException e) {
            System.err.println("Failed to start server: " + e.getMessage());
            e.printStackTrace();
        }
    }

}