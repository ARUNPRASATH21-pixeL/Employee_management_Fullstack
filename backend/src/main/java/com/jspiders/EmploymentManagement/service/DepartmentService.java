package com.jspiders.EmploymentManagement.service;

import com.jspiders.EmploymentManagement.dto.DepartmentDTO;
import com.jspiders.EmploymentManagement.entity.Department;
import com.jspiders.EmploymentManagement.exception.BadRequestException;
import com.jspiders.EmploymentManagement.exception.ResourceNotFoundException;
import com.jspiders.EmploymentManagement.repository.DepartmentRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class DepartmentService {

    private final DepartmentRepository departmentRepository;

    public List<DepartmentDTO> getAll() {
        return departmentRepository.findAll().stream().map(this::toDTO).toList();
    }

    public DepartmentDTO getById(Long id) {
        return toDTO(findEntity(id));
    }

    @Transactional
    public DepartmentDTO create(DepartmentDTO dto) {
        departmentRepository.findByNameIgnoreCase(dto.getName()).ifPresent(d -> {
            throw new BadRequestException("Department already exists: " + dto.getName());
        });
        Department department = Department.builder()
                .name(dto.getName())
                .description(dto.getDescription())
                .build();
        return toDTO(departmentRepository.save(department));
    }

    @Transactional
    public DepartmentDTO update(Long id, DepartmentDTO dto) {
        Department department = findEntity(id);
        department.setName(dto.getName());
        department.setDescription(dto.getDescription());
        return toDTO(departmentRepository.save(department));
    }

    @Transactional
    public void delete(Long id) {
        Department department = findEntity(id);
        departmentRepository.delete(department);
    }

    private Department findEntity(Long id) {
        return departmentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Department not found with id: " + id));
    }

    private DepartmentDTO toDTO(Department d) {
        return DepartmentDTO.builder()
                .id(d.getId())
                .name(d.getName())
                .description(d.getDescription())
                .employeeCount(d.getEmployees() == null ? 0 : d.getEmployees().size())
                .build();
    }
}
