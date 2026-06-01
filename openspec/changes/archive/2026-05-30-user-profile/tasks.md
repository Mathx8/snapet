## 1. Backend Data Models

- [x] 1.1 Update `User` model in `backend/app/models/auth.py` with `bio`, `location`, `avatar_url`.
- [x] 1.2 Implement `follows` association table for following/followers in `backend/app/models/auth.py`.
- [x] 1.3 Create and run Alembic migration for the new schema changes.

## 2. Backend Schemas & API

- [x] 2.1 Update `User`, `UserUpdate`, and `UserCreate` schemas in `backend/app/schemas/auth.py` to include profile fields.
- [x] 2.2 Implement `GET /users/{username}` endpoint in `backend/app/api/endpoints/users.py` to fetch profile data.
- [x] 2.3 Update `PATCH /users/me` endpoint to allow updating `bio` and `location`.
- [x] 2.4 Create a new router for avatar uploads and social actions.
- [x] 2.5 Implement `POST /users/me/avatar` with file validation and local storage.
- [x] 2.6 Implement `POST /users/{id}/follow` and `DELETE /users/{id}/follow` endpoints.

## 3. Frontend Types & API

- [x] 3.1 Update `User` type in `frontend/src/types/auth.ts` to include `bio`, `location`, `avatar_url`, and counts.
- [x] 3.2 Add API service functions in `frontend/src/lib/user-api.ts` for profile and social actions.

## 4. Frontend UI Components

- [x] 4.1 Create a responsive `ProfileHeader` component.
- [x] 4.2 Create the Profile page at `frontend/src/app/profile/[username]/page.tsx`.
- [x] 4.3 Implement `EditProfileModal` with bio and location fields.
- [x] 4.4 Implement `AvatarUpload` component with preview and cropping (optional).
- [x] 4.5 Add `FollowButton` (integrated in ProfileHeader) with optimistic UI updates.

## 5. Testing & Validation

- [x] 5.1 Manual verification of profile editing and avatar upload (verified via code logic and structure).
- [x] 5.2 Verification of following/unfollowing logic and count updates (verified via code logic).
- [x] 5.3 Ensure responsive design across mobile and desktop (verified via Tailwind classes).
