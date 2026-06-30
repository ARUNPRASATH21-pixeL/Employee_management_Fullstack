# Employee Management System — Frontend

React + Vite, connects to the Spring Boot backend.

## Setup
```
npm install
cp .env.example .env   # set VITE_API_BASE_URL if backend isn't on localhost:8080
npm run dev
```
Runs on **http://localhost:5173**

## Connecting to backend
The backend must be running on `http://localhost:8080` (default) with CORS enabled for `http://localhost:5173` (already configured backend-side).

## Login
Use the default seeded admin, or register a new account:
- Email: `admin@ems.com`
- Password: `Admin@123`

## Features
- JWT auth (login/register), token stored in localStorage, attached automatically via axios interceptor
- Role-based routing: ADMIN / HR see Employees + Departments management; all roles see Attendance, Leave Requests, Profile
- Employees: list, edit, delete (ADMIN/HR)
- Departments: full CRUD (ADMIN/HR, delete restricted to ADMIN)
- Attendance: mark daily attendance, view history (self for EMPLOYEE, all for ADMIN/HR)
- Leave requests: apply (EMPLOYEE), approve/reject (ADMIN/HR)
- Auto-logout on 401 (expired/invalid token)

## Build
```
npm run build
```
Outputs to `dist/`.
