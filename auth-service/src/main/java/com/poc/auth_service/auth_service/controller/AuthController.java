package com.poc.auth_service.auth_service.controller;

import com.poc.auth_service.auth_service.dto.LoginRequest;
import com.poc.auth_service.auth_service.dto.LoginResponse;
import com.poc.auth_service.auth_service.service.AuthService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/auth")
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    @PostMapping("/login")
    public ResponseEntity<LoginResponse> login(@RequestBody LoginRequest request) {
        return ResponseEntity.ok(authService.login(request));
    }
}