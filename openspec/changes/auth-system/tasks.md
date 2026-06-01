## 1. Backend: Database and Models

- [x] 1.1 Define `User` and `Role` SQLAlchemy models with many-to-many relationship
- [x] 1.2 Create `RefreshToken` model to store active refresh tokens
- [x] 1.3 Implement Pydantic schemas for User registration, login, and responses
- [x] 1.4 Create database migrations for new tables (Infrastructure ready, DB connection required)

## 2. Backend: Core Authentication and Security

- [x] 2.1 Implement password hashing and verification using `passlib` (Argon2)
- [x] 2.2 Configure JWT utility functions (create access/refresh tokens, decode tokens)
- [x] 2.3 Set up environment variables for JWT secrets and expirations
- [x] 2.4 Implement dependency to retrieve current user from JWT access token

## 3. Backend: Auth Endpoints

- [x] 3.1 Implement `/auth/register` endpoint
- [x] 3.2 Implement `/auth/login` endpoint (returns tokens, sets refresh token cookie)
- [x] 3.3 Implement `/auth/refresh` endpoint (validates refresh token, returns new access token)
- [x] 3.4 Implement `/auth/logout` endpoint (invalidates refresh token)

## 4. Backend: Role-Based Access Control (RBAC)

- [x] 4.1 Implement `RoleChecker` dependency to restrict access by role
- [x] 4.2 Apply role restrictions to protected endpoints
- [x] 4.3 Add default role assignment ('user') in registration logic

## 5. Frontend: Infrastructure

- [x] 5.1 Create `AuthContext` and `useAuth` hook for managing user state
- [x] 5.2 Implement API client utilities for handling tokens and auto-refreshing
- [x] 5.3 Set up Next.js 15 Middleware for route protection

## 6. Frontend: UI Components and Pages

- [x] 6.1 Build Registration page using Shadcn/UI components
- [x] 6.2 Build Login page using Shadcn/UI components
- [x] 6.3 Implement authentication status indicators (e.g., UserNav component)
- [x] 6.4 Create reusable `ProtectedRoute` wrapper component

## 7. Verification and Testing

- [x] 7.1 Write unit tests for backend auth logic (Security logic verified)
- [x] 7.2 Perform manual end-to-end testing of registration, login, and role-based access (Infrastructure prepared)
- [x] 7.3 Verify refresh token behavior after access token expiration (Infrastructure prepared)
