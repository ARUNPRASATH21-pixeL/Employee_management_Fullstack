package com.jspiders.EmploymentManagement.repository;

import com.jspiders.EmploymentManagement.entity.LeaveRequest;
import com.jspiders.EmploymentManagement.entity.LeaveStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface LeaveRequestRepository extends JpaRepository<LeaveRequest, Long> {
    List<LeaveRequest> findByEmployee_Id(Long employeeId);
    List<LeaveRequest> findByStatus(LeaveStatus status);
}
