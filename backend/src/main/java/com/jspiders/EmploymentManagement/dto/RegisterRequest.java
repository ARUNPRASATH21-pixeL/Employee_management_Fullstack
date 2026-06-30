package com.jspiders.EmploymentManagement.dto;

import com.jspiders.EmploymentManagement.entity.Role;
import jakarta.validation.constraints.*;
import lombok.*;

@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class RegisterRequest {
    @NotBlank
    private String name;

    @NotBlank @Email
    private String email;

    @NotBlank @Size(min = 6, message = "Password must be at least 6 characters")
    private String password;

    @NotNull
    private Role role;

    // optional employee profile fields
    private String phone;
    private String designation;
    private Double salary;
    private Long departmentId;
}
