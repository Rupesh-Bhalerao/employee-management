
package com.example.employeemanagement.controller;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.AuthenticationException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import com.example.employeemanagement.dto.AuthResponse;
import com.example.employeemanagement.dto.LoginRequest;
import com.example.employeemanagement.dto.RegisterRequest;
import com.example.employeemanagement.entity.User;
import com.example.employeemanagement.repository.UserRepository;
import com.example.employeemanagement.service.JwtService;
import org.springframework.security.core.Authentication;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

	private final AuthenticationManager authenticationManager;
	private final JwtService jwtService;

	private final UserRepository userRepository;
	private final PasswordEncoder passwordEncoder;

	public AuthController(AuthenticationManager authenticationManager, JwtService jwtService,
			UserRepository userRepository, PasswordEncoder passwordEncoder) {

		this.authenticationManager = authenticationManager;
		this.jwtService = jwtService;
		this.userRepository = userRepository;
		this.passwordEncoder = passwordEncoder;
	}

	@PostMapping("/login")
	public ResponseEntity<AuthResponse> login(
	        @RequestBody LoginRequest request) {

	    Authentication authentication =
	            authenticationManager.authenticate(
	                new UsernamePasswordAuthenticationToken(
	                    request.username(),
	                    request.password()
	                )
	            );

	    String token = jwtService.generateToken(
	            authentication.getName()
	    );

	    String role = authentication.getAuthorities()
	            .stream()
	            .map(authority -> authority.getAuthority())
	            .filter(authority -> authority.startsWith("ROLE_"))
	            .map(authority -> authority.substring(5))
	            .findFirst()
	            .orElse("USER");

	    AuthResponse response =
	            new AuthResponse(token, "Bearer", role);

	    return ResponseEntity.ok(response);
	}

	@PostMapping("/register")
	public ResponseEntity<?> register(@RequestBody RegisterRequest request) {

		if (userRepository.existsByUsername(request.username())) {
			return ResponseEntity.badRequest().body("Username already exists");
		}

		if (userRepository.existsByEmail(request.email())) {
			return ResponseEntity.badRequest().body("Email already exists");
		}

		User user = new User();

		user.setUsername(request.username());
		user.setEmail(request.email());

		// Encode password before saving
		user.setPassword(passwordEncoder.encode(request.password()));

		// Every registered user gets USER role
		user.setRole("USER");

		userRepository.save(user);

		return ResponseEntity.status(HttpStatus.CREATED).body("Registration successful");
	}
}