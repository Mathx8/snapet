## ADDED Requirements

### Requirement: User Registration
The system SHALL allow new users to register by providing a unique email, username, and password.

#### Scenario: Successful Registration
- **WHEN** user provides a valid email, unique username, and strong password
- **THEN** system creates a new user record and returns a success message

#### Scenario: Registration with existing email
- **WHEN** user provides an email that is already registered
- **THEN** system returns a conflict error (409)

### Requirement: User Login
The system SHALL authenticate users via email and password, returning a JWT access token and a refresh token upon success.

#### Scenario: Successful Login
- **WHEN** user provides correct email and password
- **THEN** system returns a JWT access token and a refresh token

#### Scenario: Login with incorrect credentials
- **WHEN** user provides incorrect email or password
- **THEN** system returns an unauthorized error (401)

### Requirement: Token Refresh
The system SHALL allow users to obtain a new JWT access token using a valid refresh token.

#### Scenario: Successful Token Refresh
- **WHEN** user provides a valid, non-expired refresh token
- **THEN** system returns a new JWT access token

#### Scenario: Refresh with invalid token
- **WHEN** user provides an expired or invalid refresh token
- **THEN** system returns an unauthorized error (401)

### Requirement: Secure Password Storage
The system SHALL store user passwords using a secure one-way hashing algorithm (e.g., Argon2 or BCrypt).

#### Scenario: Password Hashing
- **WHEN** a user is created or password is changed
- **THEN** the plain-text password is never stored; only its secure hash is saved in the database
