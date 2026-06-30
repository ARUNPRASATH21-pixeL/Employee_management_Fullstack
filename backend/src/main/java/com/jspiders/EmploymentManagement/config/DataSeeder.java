package com.jspiders.EmploymentManagement.config;

import com.jspiders.EmploymentManagement.entity.Role;
import com.jspiders.EmploymentManagement.entity.User;
import com.jspiders.EmploymentManagement.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class DataSeeder implements CommandLineRunner {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) {
        if (!userRepository.existsByEmail("admin@ems.com")) {
            User admin = User.builder()
                    .name("System Admin")
                    .email("admin@ems.com")
                    .password(passwordEncoder.encode("Admin@123"))
                    .role(Role.ADMIN)
                    .enabled(true)
                    .build();
            userRepository.save(admin);
            System.out.println("Default admin created -> email: admin@ems.com / password: Admin@123");
        }
    }
}
