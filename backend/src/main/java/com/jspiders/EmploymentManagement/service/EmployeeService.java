package com.jspiders.EmploymentManagement.service;

import com.jspiders.EmploymentManagement.dto.EmployeeDTO;
import com.jspiders.EmploymentManagement.dto.EmployeeUpdateRequest;
import com.jspiders.EmploymentManagement.entity.Department;
import com.jspiders.EmploymentManagement.entity.Employee;
import com.jspiders.EmploymentManagement.exception.ResourceNotFoundException;
import com.jspiders.EmploymentManagement.repository.DepartmentRepository;
import com.jspiders.EmploymentManagement.repository.EmployeeRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class EmployeeService {

    private final EmployeeRepository employeeRepository;
    private final DepartmentRepository departmentRepository;

    public List<EmployeeDTO> getAll() {
        return employeeRepository.findAll().stream().map(this::toDTO).toList();
    }

    public EmployeeDTO getById(Long id) {
        return toDTO(findEntity(id));
    }

    public EmployeeDTO getByEmail(String email) {
        Employee employee = employeeRepository.findByUser_Email(email)
                .orElseThrow(() -> new ResourceNotFoundException("Employee profile not found"));
        return toDTO(employee);
    }

    public List<EmployeeDTO> getByDepartment(Long departmentId) {
        return employeeRepository.findByDepartment_Id(departmentId).stream().map(this::toDTO).toList();
    }

    @Transactional
    public EmployeeDTO update(Long id, EmployeeUpdateRequest request) {
        Employee employee = findEntity(id);

        if (request.getName() != null) employee.getUser().setName(request.getName());
        if (request.getPhone() != null) employee.setPhone(request.getPhone());
        if (request.getDesignation() != null) employee.setDesignation(request.getDesignation());
        if (request.getSalary() != null) employee.setSalary(request.getSalary());
        if (request.getAddress() != null) employee.setAddress(request.getAddress());
        if (request.getDepartmentId() != null) {
            Department department = departmentRepository.findById(request.getDepartmentId())
                    .orElseThrow(() -> new ResourceNotFoundException("Department not found"));
            employee.setDepartment(department);
        }

        return toDTO(employeeRepository.save(employee));
    }

    @Transactional
    public void delete(Long id) {
        Employee employee = findEntity(id);
        employeeRepository.delete(employee);
    }

    private Employee findEntity(Long id) {
        return employeeRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Employee not found with id: " + id));
    }

    private EmployeeDTO toDTO(Employee e) {
        return EmployeeDTO.builder()
                .id(e.getId())
                .userId(e.getUser() != null ? e.getUser().getId() : null)
                .name(e.getUser() != null ? e.getUser().getName() : null)
                .email(e.getUser() != null ? e.getUser().getEmail() : null)
                .role(e.getUser() != null ? e.getUser().getRole().name() : null)
                .phone(e.getPhone())
                .designation(e.getDesignation())
                .salary(e.getSalary())
                .joiningDate(e.getJoiningDate())
                .address(e.getAddress())
                .departmentId(e.getDepartment() != null ? e.getDepartment().getId() : null)
                .departmentName(e.getDepartment() != null ? e.getDepartment().getName() : null)
                .build();
    }
}
