package com.jspiders.EmploymentManagement.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.*;

@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class DepartmentDTO {
    private Long id;

    @NotBlank
    private String name;

    private String description;
    private Integer employeeCount;
}
