package com.jspiders.EmploymentManagement.dto;

import lombok.*;

@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class EmployeeUpdateRequest {
    private String name;
    private String phone;
    private String designation;
    private Double salary;
    private String address;
    private Long departmentId;
}
