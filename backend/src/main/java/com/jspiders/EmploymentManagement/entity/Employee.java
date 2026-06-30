package com.jspiders.EmploymentManagement.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDate;

@Entity
@Table(name = "employees")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Employee {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToOne
    @JoinColumn(name = "user_id", referencedColumnName = "id", unique = true)
    private User user;

    private String phone;
    private String designation;
    private Double salary;
    private LocalDate joiningDate;
    private String address;

    @ManyToOne
    @JoinColumn(name = "department_id")
    private Department department;
}
