package com.jspiders.EmploymentManagement.repository;

import com.jspiders.EmploymentManagement.entity.Attendance;
import org.springframework.data.jpa.repository.JpaRepository;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

public interface AttendanceRepository extends JpaRepository<Attendance, Long> {
    List<Attendance> findByEmployee_Id(Long employeeId);
    Optional<Attendance> findByEmployee_IdAndDate(Long employeeId, LocalDate date);
    List<Attendance> findByDate(LocalDate date);
}
