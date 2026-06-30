package com.jspiders.EmploymentManagement.dto;

import com.jspiders.EmploymentManagement.entity.AttendanceStatus;
import lombok.*;
import java.time.LocalDate;

@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class AttendanceDTO {
    private Long id;
    private Long employeeId;
    private String employeeName;
    private LocalDate date;
    private AttendanceStatus status;
    private String remarks;
}
