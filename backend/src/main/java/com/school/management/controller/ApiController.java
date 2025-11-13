package com.school.management.controller;

import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import java.io.OutputStream;
import java.nio.charset.StandardCharsets;

import com.school.management.config.AppConfig;
import com.sun.net.httpserver.HttpExchange;
import com.sun.net.httpserver.HttpHandler;

public class ApiController implements HttpHandler {

    private AppConfig appConfig = new AppConfig();

    @Override
    public void handle(HttpExchange exchange) throws IOException {
        String requestMethod = exchange.getRequestMethod();
        String path = exchange.getRequestURI().getPath();

        try {
            if ("POST".equals(requestMethod) && "/auth/login".equals(path)) {
                handleLogin(exchange);
            } else if ("POST".equals(requestMethod) && "/auth/register".equals(path)) {
                handleRegister(exchange);
            } else if ("GET".equals(requestMethod) && "/users".equals(path)) {
                handleGetUsers(exchange);
            } else {
                sendResponse(exchange, 404, "{\"error\": \"Endpoint not found\"}");
            }
        } catch (Exception e) {
            e.printStackTrace();
            sendResponse(exchange, 500, "{\"error\": \"Internal server error\"}");
        }
    }

    private void handleLogin(HttpExchange exchange) throws IOException {
        String requestBody = getRequestBody(exchange);
        // Parse JSON request body (simplified)
        // In a real implementation, you would use a JSON library like Jackson or Gson

        // For now, we'll simulate a successful login
        String response = "{\n" +
                "  \"token\": \"eyJhbGciOiJIUzUxMiJ9.sample.token\",\n" +
                "  \"user\": {\n" +
                "    \"id\": 1,\n" +
                "    \"name\": \"Admin User\",\n" +
                "    \"email\": \"admin@example.com\",\n" +
                "    \"role\": \"ADMIN\"\n" +
                "  }\n" +
                "}";

        sendResponse(exchange, 200, response);
    }

    private void handleRegister(HttpExchange exchange) throws IOException {
        String requestBody = getRequestBody(exchange);
        // Parse JSON request body (simplified)

        // For now, we'll simulate a successful registration
        String response = "{\n" +
                "  \"id\": 2,\n" +
                "  \"name\": \"New User\",\n" +
                "  \"email\": \"newuser@example.com\",\n" +
                "  \"role\": \"STUDENT\"\n" +
                "}";

        sendResponse(exchange, 200, response);
    }

    private void handleGetUsers(HttpExchange exchange) throws IOException {
        // For now, we'll return a sample list of users
        String response = "[\n" +
                "  {\n" +
                "    \"id\": 1,\n" +
                "    \"name\": \"Admin User\",\n" +
                "    \"email\": \"admin@example.com\",\n" +
                "    \"role\": \"ADMIN\"\n" +
                "  },\n" +
                "  {\n" +
                "    \"id\": 2,\n" +
                "    \"name\": \"Teacher User\",\n" +
                "    \"email\": \"teacher@example.com\",\n" +
                "    \"role\": \"TEACHER\"\n" +
                "  }\n" +
                "]";

        sendResponse(exchange, 200, response);
    }

    private String getRequestBody(HttpExchange exchange) throws IOException {
        InputStreamReader isr = new InputStreamReader(exchange.getRequestBody(), StandardCharsets.UTF_8);
        BufferedReader br = new BufferedReader(isr);
        StringBuilder requestBody = new StringBuilder();
        String line;
        while ((line = br.readLine()) != null) {
            requestBody.append(line);
        }
        return requestBody.toString();
    }

    private void sendResponse(HttpExchange exchange, int statusCode, String response) throws IOException {
        exchange.getResponseHeaders().set("Content-Type", "application/json");
        exchange.sendResponseHeaders(statusCode, response.getBytes(StandardCharsets.UTF_8).length);

        OutputStream os = exchange.getResponseBody();
        os.write(response.getBytes(StandardCharsets.UTF_8));
        os.close();
    }
}