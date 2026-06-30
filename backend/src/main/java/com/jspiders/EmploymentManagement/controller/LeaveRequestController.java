package com.jspiders.EmploymentManagement.controller;

import com.jspiders.EmploymentManagement.dto.LeaveActionRequest;
import com.jspiders.EmploymentManagement.dto.LeaveRequestDTO;
import com.jspiders.EmploymentManagement.service.LeaveRequestService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/leaves")
@RequiredArgsConstructor
public class LeaveRequestController {

    private final LeaveRequestService leaveRequestService;

    @PostMapping("/apply")
    public ResponseEntity<LeaveRequestDTO> apply(@RequestBody LeaveRequestDTO dto) {
        return ResponseEntity.ok(leaveRequestService.apply(dto));
    }

    @GetMapping("/my/{employeeId}")
    public ResponseEntity<List<LeaveRequestDTO>> getMy(@PathVariable Long employeeId) {
        return ResponseEntity.ok(leaveRequestService.getByEmployee(employeeId));
    }

    @GetMapping
    @PreAuthorize("hasAnyRole('ADMIN','HR')")
    public ResponseEntity<List<LeaveRequestDTO>> getAll() {
        return ResponseEntity.ok(leaveRequestService.getAll());
    }

    @GetMapping("/pending")
    @PreAuthorize("hasAnyRole('ADMIN','HR')")
    public ResponseEntity<List<LeaveRequestDTO>> getPending() {
        return ResponseEntity.ok(leaveRequestService.getPending());
    }

    @PatchMapping("/{id}/status")
    @PreAuthorize("hasAnyRole('ADMIN','HR')")
    public ResponseEntity<LeaveRequestDTO> updateStatus(@PathVariable Long id, @RequestBody LeaveActionRequest request) {
        return ResponseEntity.ok(leaveRequestService.updateStatus(id, request));
    }
}
