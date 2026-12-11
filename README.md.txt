
# Employee Management System

A full-stack Employee Management System developed using Spring Boot, React, and MySQL.

## Technologies Used

### Backend
- Java 17
- Spring Boot
- Spring MVC
- Spring Data JPA
- Hibernate
- Spring Security
- JWT Authentication
- Maven

### Frontend
- React
- JavaScript
- Axios
- React Router
- Bootstrap
- Vite

### Database
- MySQL

## Features

- User Registration and Login
- JWT Authentication
- Role-Based Authorization
- Admin and User Roles
- Add Employee
- View Employees
- Update Employee
- Delete Employee
- Search Employees by Department
- Form Validation
- Global Exception Handling

## User Roles

### ADMIN
- Add employees
- View employees
- Update employees
- Delete employees

### USER
- View employees
- Search employees

## Backend Setup

1. Clone the repository.
2. Open the backend project in STS or Eclipse.
3. Create a MySQL database named employee_management.
4. Configure database credentials in application.properties.
5. Set the JWT_SECRET environment variable.
6. Run EmployeeManagementApplication.java.

## Frontend Setup

```bash
cd employee-management-frontend
npm install
npm run dev
```

Frontend URL: http://localhost:5173

Backend URL: http://localhost:8080
