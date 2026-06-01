## Context

Snapet currently lacks a user authentication system. Users cannot create profiles or interact with the platform in a personalized way. This design document outlines the implementation of a secure, scalable authentication system using JWT, FastAPI, and PostgreSQL.

## Goals / Non-Goals

**Goals:**
- Implement secure user registration and login.
- Use JWT for stateless authentication.
- Implement refresh tokens to maintain user sessions securely.
- Establish a Role-Based Access Control (RBAC) system.
- Provide a seamless frontend experience using Next.js 15 and Shadcn/UI.

**Non-Goals:**
- Social login (Google, GitHub, etc.) - to be addressed in a future phase.
- Multi-factor authentication (MFA).
- Password recovery/reset via email (MVP will focus on core auth).

## Decisions

### 1. Authentication Strategy: JWT with Refresh Tokens
- **Rationale**: JWTs allow for stateless authentication, which scales well. Refresh tokens stored in HTTP-only cookies provide a balance between security and user experience.
- **Implementation**: 
    - Access Token: Short-lived (e.g., 15 minutes), sent in the `Authorization` header.
    - Refresh Token: Long-lived (e.g., 7 days), stored in a `Secure`, `HttpOnly`, `SameSite=Lax` cookie.
- **Alternatives**: Session-based auth (requires server-side state/Redis).

### 2. Password Hashing: Argon2
- **Rationale**: Argon2id is the current winner of the Password Hashing Competition and offers superior resistance to GPU-based attacks compared to BCrypt.
- **Implementation**: Use `passlib` with the `argon2-cffi` backend.

### 3. Role-Based Access Control (RBAC)
- **Rationale**: Provides a flexible way to manage permissions as the platform grows.
- **Implementation**:
    - `users` table: stores core user data and password hashes.
    - `roles` table: defines roles (e.g., 'user', 'admin').
    - `user_roles` join table: enables many-to-many relationship (though users may start with one role).
    - FastAPI dependencies will extract the role from the JWT payload to authorize requests.

### 4. Frontend Integration
- **Rationale**: Next.js 15 requires careful handling of auth state across Server and Client Components.
- **Implementation**:
    - Use an `AuthProvider` (React Context) to manage user state in Client Components.
    - Use Middleware to protect routes and handle token refreshing.
    - UI components from Shadcn/UI for consistent design.

## Risks / Trade-offs

- **[Risk] Cross-Site Scripting (XSS)** → **[Mitigation]** Store refresh tokens in HTTP-only cookies; avoid storing sensitive data in `localStorage`.
- **[Risk] Role Syncing** → **[Mitigation]** Include roles in the JWT payload to avoid database lookups on every request, while ensuring a mechanism to invalidate tokens if roles change.
- **[Risk] Token Revocation** → **[Mitigation]** While JWTs are stateless, we will store refresh tokens in the database to allow for explicit logout and session revocation.
