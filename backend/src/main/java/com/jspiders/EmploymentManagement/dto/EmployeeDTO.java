package com.jspiders.EmploymentManagement.dto;

import lombok.*;
import java.time.LocalDate;

@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class EmployeeDTO {
    private Long id;
    private Long userId;
    private String name;
    private String email;
    private String role;
    private String phone;
    private String designation;
    private Double salary;
    private LocalDate joiningDate;
    private String address;
    private Long departmentId;
    private String departmentName;
}
