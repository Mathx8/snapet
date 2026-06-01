## ADDED Requirements

### Requirement: Role Assignment
The system SHALL assign a default 'user' role to all new registrants and allow administrators to assign other roles.

#### Scenario: Default Role Assignment
- **WHEN** a new user registers
- **THEN** the system automatically assigns them the 'user' role

### Requirement: Role-Based Access Control (RBAC)
The system SHALL restrict access to specific endpoints based on the user's assigned role.

#### Scenario: Authorized Access
- **WHEN** a user with the required role (e.g., 'admin') attempts to access a protected endpoint
- **THEN** the system grants access to the resource

#### Scenario: Unauthorized Access
- **WHEN** a user without the required role attempts to access a protected endpoint
- **THEN** the system returns a forbidden error (403)
