package com.reactspringcrudoperation.employeecrud.controller;

import com.reactspringcrudoperation.employeecrud.dto.EmployeeDto;
import com.reactspringcrudoperation.employeecrud.entity.Employee;
import com.reactspringcrudoperation.employeecrud.repository.EmployeeRepository;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.*;
@CrossOrigin(origins = "http://localhost:3000")
@RestController
@RequestMapping("/api/employee/")
public class EmployeeController {
    @Autowired
    private EmployeeRepository employeeRepository;
    @GetMapping("/employees")
    public List<Employee> getEmployee(){
        return employeeRepository.findAll();
    }
    @PostMapping("/save")
    public void createEmployee(@RequestBody @Valid  EmployeeDto employeeDto){
        Employee employee = new Employee();
        employee.setFirstName(employeeDto.getFirstName());
        employee.setLastName(employeeDto.getLastName());
        employee.setEmailId(employeeDto.getEmailId().toLowerCase().trim());
        employeeRepository.save(employee);

    }
}
