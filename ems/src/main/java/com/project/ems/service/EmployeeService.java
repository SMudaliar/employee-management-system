package com.project.ems.service;

import java.util.List;

import com.project.ems.dto.EmployeeRequestDto;
import com.project.ems.dto.EmployeeResponseDto;
import com.project.ems.dto.EmployeeResponseUpdatedDto;

public interface EmployeeService {
	
    EmployeeResponseDto createEmployee(EmployeeRequestDto dto);
    EmployeeResponseDto updateEmployee(Long id, EmployeeRequestDto dto);
    List<EmployeeResponseDto> getAllEmployees();
    EmployeeResponseUpdatedDto getEmployeeById(Long id);
    void deleteEmployee(Long id);

}
