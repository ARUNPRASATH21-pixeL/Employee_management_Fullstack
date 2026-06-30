package com.jspiders.EmploymentManagement.dto;

import com.jspiders.EmploymentManagement.entity.LeaveStatus;
import lombok.*;

@Getter @Setter @NoArgsConstructor @AllArgsConstructor
public class LeaveActionRequest {
    private LeaveStatus status; // APPROVED or REJECTED
    private String adminRemarks;
}
