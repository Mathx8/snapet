## Context

Snapet needs to support pet profiles. This requires a new set of tables and endpoints to manage pet data and their association with users.

## Goals / Non-Goals

**Goals:**
- Enable pet profile creation and management.
- Support pet avatars and photo galleries.
- Display pet information on user profiles.

**Non-Goals:**
- Pet-to-pet follows (for now).
- Pet social feed (covered by posts later).

## Decisions

### 1. Data Model
- **`Pet` table**: `id`, `name`, `species`, `breed`, `age`, `bio`, `avatar_url`, `owner_id`.
- **`PetPhoto` table**: `id`, `pet_id`, `url`, `caption`, `created_at`.
- **Relationship**: `User` has many `Pets`. `Pet` has many `PetPhotos`.

### 2. File Storage
- Reuse the `static/uploads` pattern.
- New folders: `static/uploads/pets/avatars` and `static/uploads/pets/gallery`.

### 3. API
- `GET /api/v1/pets/{pet_id}`: Fetch pet info.
- `POST /api/v1/pets`: Create a pet.
- `PATCH /api/v1/pets/{pet_id}`: Update pet info.
- `POST /api/v1/pets/{pet_id}/avatar`: Upload avatar.
- `POST /api/v1/pets/{pet_id}/photos`: Upload gallery photo.
- `GET /api/v1/users/{username}/pets`: List pets for a user.

## Risks / Trade-offs

- **[Risk] Large number of photos** → **Mitigation**: Limit gallery size per pet (e.g., 20 photos).
- **[Trade-off] Local storage** → Same as user avatars, sufficient for now.
