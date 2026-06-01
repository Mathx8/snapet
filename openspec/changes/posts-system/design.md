## Context

Snapet currently has user and pet profiles but lacks a way for users to share content. This design introduces a post system where posts are tied to both a user and a pet.

## Goals / Non-Goals

**Goals:**
- Implement a multi-image post system.
- Allow users to post on behalf of their pets.
- Support basic CRUD for posts.
- Responsive display of posts.

**Non-Goals:**
- Comments and Likes (future features).
- Video support (images only for now).

## Decisions

### 1. Data Model
- **`Post` table**: `id`, `caption`, `visibility`, `created_at`, `updated_at`, `user_id`, `pet_id`.
- **`PostMedia` table**: `id`, `post_id`, `url`, `order`.
- **Relationship**:
  - `User` has many `Posts`.
  - `Pet` has many `Posts`.
  - `Post` has many `PostMedia`.

### 2. Media Handling
- **Upload**: `multipart/form-data` accepting multiple files.
- **Validation**: Max 5 images per post, max 5MB per image, JPEG/PNG only.
- **Storage**: `static/uploads/posts/{post_id}/`.

### 3. API
- `POST /api/v1/posts`: Create post (with images).
- `GET /api/v1/posts/{id}`: Get post details.
- `PATCH /api/v1/posts/{id}`: Update post (caption/visibility).
- `DELETE /api/v1/posts/{id}`: Delete post.
- `GET /api/v1/pets/{pet_id}/posts`: Get posts for a pet.
- `GET /api/v1/feed`: Get global public feed.

## Risks / Trade-offs

- **[Risk] High storage usage** → **Mitigation**: Limit images per post and total file size. Use image compression/resizing in the future.
- **[Trade-off] Simple visibility** → Using a string enum (`public`, `private`) is simple but might need refinement later for "followers-only".
