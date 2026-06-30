package com.jspiders.EmploymentManagement.service;

import com.jspiders.EmploymentManagement.dto.AttendanceDTO;
import com.jspiders.EmploymentManagement.entity.Attendance;
import com.jspiders.EmploymentManagement.entity.Employee;
import com.jspiders.EmploymentManagement.exception.BadRequestException;
import com.jspiders.EmploymentManagement.exception.ResourceNotFoundException;
import com.jspiders.EmploymentManagement.repository.AttendanceRepository;
import com.jspiders.EmploymentManagement.repository.EmployeeRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;

@Service
@RequiredArgsConstructor
public class AttendanceService {

    private final AttendanceRepository attendanceRepository;
    private final EmployeeRepository employeeRepository;

    @Transactional
    public AttendanceDTO mark(AttendanceDTO dto) {
        Employee employee = employeeRepository.findById(dto.getEmployeeId())
                .orElseThrow(() -> new ResourceNotFoundException("Employee not found"));

        LocalDate date = dto.getDate() != null ? dto.getDate() : LocalDate.now();

        Attendance attendance = attendanceRepository.findByEmployee_IdAndDate(employee.getId(), date)
                .orElse(Attendance.builder().employee(employee).date(date).build());

        if (dto.getStatus() == null) throw new BadRequestException("Attendance status is required");

        attendance.setStatus(dto.getStatus());
        attendance.setRemarks(dto.getRemarks());

        return toDTO(attendanceRepository.save(attendance));
    }

    public List<AttendanceDTO> getByEmployee(Long employeeId) {
        return attendanceRepository.findByEmployee_Id(employeeId).stream().map(this::toDTO).toList();
    }

    public List<AttendanceDTO> getByDate(LocalDate date) {
        return attendanceRepository.findByDate(date).stream().map(this::toDTO).toList();
    }

    public List<AttendanceDTO> getAll() {
        return attendanceRepository.findAll().stream().map(this::toDTO).toList();
    }

    private AttendanceDTO toDTO(Attendance a) {
        return AttendanceDTO.builder()
                .id(a.getId())
                .employeeId(a.getEmployee().getId())
                .employeeName(a.getEmployee().getUser() != null ? a.getEmployee().getUser().getName() : null)
                .date(a.getDate())
                .status(a.getStatus())
                .remarks(a.getRemarks())
                .build();
    }
}
