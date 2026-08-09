package com.poc.auth_service.auth_service.config;

import com.poc.auth_service.auth_service.entity.UserEntity;
import com.poc.auth_service.auth_service.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

@Configuration
public class DataInitializer {

    @Bean
    CommandLineRunner init(UserRepository repository, PasswordEncoder encoder) {
        return args -> {
            // Customer User
            UserEntity customer = new UserEntity();
            customer.setUsername("vishwa");
            customer.setPassword(encoder.encode("password123")); // Encoded with BCrypt
            customer.setRole("CUSTOMER");
            repository.save(customer);

            // Admin User
            UserEntity admin = new UserEntity();
            admin.setUsername("admin");
            admin.setPassword(encoder.encode("admin123"));     // Encoded with BCrypt
            admin.setRole("SUPER_ADMIN");
            repository.save(admin);
        };
    }
}