package com.example.employeemanagement.service;
import com.example.employeemanagement.exception.ResourceNotFoundException;

import java.util.List;

import org.springframework.stereotype.Service;

import com.example.employeemanagement.entity.Employee;
import com.example.employeemanagement.repository.EmployeeRepository;

@Service
public class EmployeeService {

	private final EmployeeRepository employeeRepository;

	public EmployeeService(EmployeeRepository employeeRepository) {
		this.employeeRepository = employeeRepository;
	}

	//1.add employee
	public Employee addEmployee(Employee employee) {

	    if (employeeRepository.existsByEmail(employee.getEmail())) {
	        throw new IllegalArgumentException(
	                "Employee email already exists"
	        );
	    }

	    return employeeRepository.save(employee);
	}

	//2.get all Employees
	public List<Employee> getAllEmployees() {
		return employeeRepository.findAll();
	}

	//3.get employee by id
	public Employee getEmployeeById(Long id) {
	    return employeeRepository.findById(id)
	            .orElseThrow(() ->
	                new ResourceNotFoundException(
	                    "Employee not found with id: " + id
	                )
	            );
	}

	//4.update employee
	public Employee updateEmployee(Long id, Employee employee) {

	    Employee existingEmployee = getEmployeeById(id);

	    if (!existingEmployee.getEmail().equals(employee.getEmail())
	            && employeeRepository.existsByEmail(employee.getEmail())) {

	        throw new IllegalArgumentException(
	                "Employee email already exists"
	        );
	    }

	    existingEmployee.setName(employee.getName());
	    existingEmployee.setEmail(employee.getEmail());
	    existingEmployee.setDepartment(employee.getDepartment());
	    existingEmployee.setSalary(employee.getSalary());

	    return employeeRepository.save(existingEmployee);
	}

  	//5.delete employee

	public void deleteEmployee(long id) {
		Employee employee = getEmployeeById(id);

		employeeRepository.delete(employee);
	}

	//6.find Employee By Department

	public List<Employee> getEmployeeByDepartment(String department) {
		return employeeRepository.findByDepartment(department);
	}
}
