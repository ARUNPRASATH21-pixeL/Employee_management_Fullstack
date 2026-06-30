package com.jspiders.EmploymentManagement.service;

import com.jspiders.EmploymentManagement.dto.LeaveActionRequest;
import com.jspiders.EmploymentManagement.dto.LeaveRequestDTO;
import com.jspiders.EmploymentManagement.entity.Employee;
import com.jspiders.EmploymentManagement.entity.LeaveRequest;
import com.jspiders.EmploymentManagement.entity.LeaveStatus;
import com.jspiders.EmploymentManagement.exception.BadRequestException;
import com.jspiders.EmploymentManagement.exception.ResourceNotFoundException;
import com.jspiders.EmploymentManagement.repository.EmployeeRepository;
import com.jspiders.EmploymentManagement.repository.LeaveRequestRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class LeaveRequestService {

    private final LeaveRequestRepository leaveRequestRepository;
    private final EmployeeRepository employeeRepository;

    @Transactional
    public LeaveRequestDTO apply(LeaveRequestDTO dto) {
        Employee employee = employeeRepository.findById(dto.getEmployeeId())
                .orElseThrow(() -> new ResourceNotFoundException("Employee not found"));

        if (dto.getFromDate() == null || dto.getToDate() == null) {
            throw new BadRequestException("From and To dates are required");
        }
        if (dto.getToDate().isBefore(dto.getFromDate())) {
            throw new BadRequestException("To date cannot be before from date");
        }

        LeaveRequest leave = LeaveRequest.builder()
                .employee(employee)
                .fromDate(dto.getFromDate())
                .toDate(dto.getToDate())
                .reason(dto.getReason())
                .status(LeaveStatus.PENDING)
                .build();

        return toDTO(leaveRequestRepository.save(leave));
    }

    @Transactional
    public LeaveRequestDTO updateStatus(Long id, LeaveActionRequest request) {
        LeaveRequest leave = leaveRequestRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Leave request not found"));

        if (request.getStatus() == null) throw new BadRequestException("Status is required");

        leave.setStatus(request.getStatus());
        leave.setAdminRemarks(request.getAdminRemarks());

        return toDTO(leaveRequestRepository.save(leave));
    }

    public List<LeaveRequestDTO> getByEmployee(Long employeeId) {
        return leaveRequestRepository.findByEmployee_Id(employeeId).stream().map(this::toDTO).toList();
    }

    public List<LeaveRequestDTO> getAll() {
        return leaveRequestRepository.findAll().stream().map(this::toDTO).toList();
    }

    public List<LeaveRequestDTO> getPending() {
        return leaveRequestRepository.findByStatus(LeaveStatus.PENDING).stream().map(this::toDTO).toList();
    }

    private LeaveRequestDTO toDTO(LeaveRequest l) {
        return LeaveRequestDTO.builder()
                .id(l.getId())
                .employeeId(l.getEmployee().getId())
                .employeeName(l.getEmployee().getUser() != null ? l.getEmployee().getUser().getName() : null)
                .fromDate(l.getFromDate())
                .toDate(l.getToDate())
                .reason(l.getReason())
                .status(l.getStatus())
                .adminRemarks(l.getAdminRemarks())
                .build();
    }
}
