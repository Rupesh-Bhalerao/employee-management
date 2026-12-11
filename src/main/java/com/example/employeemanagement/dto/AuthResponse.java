package com.example.employeemanagement.dto;

public record AuthResponse(
        String token,
        String type,
        String role
) {
}