
package com.example.employeemanagement.dto;

public record RegisterRequest(
        String username,
        String email,
        String password
) {
}
