# Employee_management_Fullstack
<<<<<<< HEAD
# Employee Management System

Full-stack Employee Management System with role-based access control (ADMIN / HR / EMPLOYEE).

**Backend:** Spring Boot 3.5, Java 17, Spring Security (JWT), MySQL, JPA
**Frontend:** React 18, Vite, React Router, Axios

## Project Structure
```
employee-management-system/
├── backend/     # Spring Boot REST API (port 8080)
└── frontend/    # React + Vite client (port 5173)
```

## Features
- JWT authentication (register/login) with role-based authorization
- Employee CRUD, Department CRUD
- Attendance marking and history
- Leave request apply / approve / reject workflow
- Role-based dashboards and protected routes (ADMIN, HR, EMPLOYEE)

## Getting Started

### 1. Backend
```bash
cd backend
# edit src/main/resources/application.properties with your MySQL username/password
./mvnw spring-boot:run
```
Runs on `http://localhost:8080`. Default admin: `admin@ems.com` / `Admin@123`

### 2. Frontend
```bash
cd frontend
npm install
npm run dev
```
Runs on `http://localhost:5173` and talks to the backend automatically (CORS pre-configured).

## Tech Stack
| Layer | Tech |
|---|---|
| Backend | Spring Boot, Spring Security, Spring Data JPA, MySQL, JWT (jjwt) |
| Frontend | React, Vite, React Router, Axios |
| Auth | JWT Bearer tokens, BCrypt password hashing |

## Screenshots
_Add screenshots here after running the app locally._

## License
MIT
=======
# Employee_management_Fullstack
>>>>>>> cf9235b4e8dce0b7241fe0448c3d2c201f661adc
