# Employee Management System — Backend

Spring Boot 3.5 + Java 17 + Spring Security (JWT) + MySQL + JPA.

## Setup
1. Create MySQL DB (or let it auto-create): `employee_management` (auto-created if your MySQL user has privileges).
2. Edit `src/main/resources/application.properties`:
   - `spring.datasource.username` / `spring.datasource.password`
3. Run:
   ```
   ./mvnw spring-boot:run
   ```
   Server starts on **http://localhost:8080**

## Default Admin (auto-seeded on first run)
- Email: `admin@ems.com`
- Password: `Admin@123`

## Roles
- **ADMIN** — full access (manage departments, employees, approve leaves, view everything)
- **HR** — manage employees, departments, attendance, approve leaves
- **EMPLOYEE** — view own profile, mark own attendance, apply for leave

## Key Endpoints
| Method | Endpoint | Access |
|---|---|---|
| POST | /api/auth/register | Public |
| POST | /api/auth/login | Public |
| GET  | /api/employees | ADMIN, HR |
| GET  | /api/employees/me | Any authenticated user |
| PUT/DELETE | /api/employees/{id} | ADMIN, HR / ADMIN |
| GET/POST/PUT/DELETE | /api/departments | ADMIN, HR (write ops ADMIN only) |
| POST | /api/attendance/mark | Any authenticated user |
| GET  | /api/attendance/employee/{id} | Any authenticated user |
| POST | /api/leaves/apply | Any authenticated user |
| GET  | /api/leaves/pending, PATCH /api/leaves/{id}/status | ADMIN, HR |

All protected endpoints require header: `Authorization: Bearer <token>` returned from login/register.

Swagger UI: http://localhost:8080/swagger-ui.html

## CORS
Configured for `http://localhost:5173` (the React/Vite frontend) in `application.properties` (`app.cors.allowed-origins`).
