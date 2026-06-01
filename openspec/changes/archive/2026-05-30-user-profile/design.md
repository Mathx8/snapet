## Context

Currently, Snapet has a basic authentication system with a `User` model containing only `username`, `email`, and `password`. There is no way for users to provide more information about themselves or to follow others.

## Goals / Non-Goals

**Goals:**
- Allow users to customize their profile (bio, location, avatar).
- Enable social networking via a following/follower system.
- Provide a responsive profile page for users to view their own and others' profiles.
- Implement secure avatar image uploads.

**Non-Goals:**
- Complex image editing (cropping, filters).
- Profile privacy settings (all profiles are public for now).
- Integration with external storage (S3) - will use local storage for now.

## Decisions

### 1. Data Model Extension
- **Decision**: Add `bio`, `location`, and `avatar_url` directly to the `User` model.
- **Rationale**: These fields are core to the user identity in Snapet and will be retrieved frequently. Keeping them in the `User` model avoids unnecessary joins and simplifies the schema.
- **Alternative**: A separate `Profile` model. This would be cleaner if the profile was very large or had many optional components, but for now, the simplicity of a single model wins.

### 2. Follower/Following Relationship
- **Decision**: Use a self-referential many-to-many relationship using an association table `user_follows`.
- **Rationale**: This is the standard way to implement a social graph in relational databases.
- **Table Structure**:
  - `follower_id`: Integer, ForeignKey to `users.id`
  - `followed_id`: Integer, ForeignKey to `users.id`

### 3. Avatar Upload Handling
- **Decision**: Backend will accept multipart/form-data, validate the file (size < 2MB, type: JPEG/PNG), and save it to a local `static/uploads/avatars` directory.
- **Rationale**: Local storage is sufficient for the prototype phase. We will use a unique filename (UUID) to avoid collisions.
- **Alternative**: Base64 encoding in JSON. This is less efficient and bloats the database/request size.

### 4. API Structure
- **Decision**: Extend `/users` endpoints and add new ones for social actions.
  - `GET /users/{username}`: Fetch public profile info.
  - `PATCH /users/me`: Update profile info.
  - `POST /users/me/avatar`: Upload avatar.
  - `POST /users/{id}/follow`: Follow a user.
  - `DELETE /users/{id}/follow`: Unfollow a user.

## Risks / Trade-offs

- **[Risk] Image Upload Security** → **Mitigation**: Strict file type validation and size limits. Serve images from a dedicated static path.
- **[Risk] Performance with many followers** → **Mitigation**: Use indexed FKs in the association table. Pagination for follower/following lists (future task).
- **[Trade-off] Local storage for avatars** → This will not scale to multiple server instances but is acceptable for the current prototype phase.
