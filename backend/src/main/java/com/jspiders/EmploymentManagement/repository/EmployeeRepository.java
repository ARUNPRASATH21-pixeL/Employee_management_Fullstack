package com.jspiders.EmploymentManagement.repository;

import com.jspiders.EmploymentManagement.entity.Employee;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface EmployeeRepository extends JpaRepository<Employee, Long> {
    Optional<Employee> findByUser_Id(Long userId);
    Optional<Employee> findByUser_Email(String email);
    java.util.List<Employee> findByDepartment_Id(Long departmentId);
}
