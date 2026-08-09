package com.poc.auth_service.auth_service.service;

import com.poc.auth_service.auth_service.dto.LoginRequest;
import com.poc.auth_service.auth_service.dto.LoginResponse;
import com.poc.auth_service.auth_service.entity.UserEntity;
import com.poc.auth_service.auth_service.repository.UserRepository;
import com.poc.auth_service.auth_service.security.JwtService;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.stereotype.Service;

@Service
public class AuthService {

    private final AuthenticationManager authenticationManager;
    private final UserRepository userRepository;
    private final JwtService jwtService;

    public AuthService(AuthenticationManager authenticationManager,
                       UserRepository userRepository,
                       JwtService jwtService) {
        this.authenticationManager = authenticationManager;
        this.userRepository = userRepository;
        this.jwtService = jwtService;
    }

    public LoginResponse login(LoginRequest request) {
        // Step 1: Authenticate via Spring Security Manager (checks BCrypt)
        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                        request.getUsername(),
                        request.getPassword()
                )
        );

        // Step 2: Fetch user record from database
        UserEntity user = userRepository.findByUsername(request.getUsername())
                .orElseThrow(() -> new RuntimeException("User not found"));

        // Step 3: Generate and return JWT
        String token = jwtService.generateToken(user);
        return new LoginResponse(token);
    }
}