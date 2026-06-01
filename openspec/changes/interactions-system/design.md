## Context

Snapet needs to move beyond a static post viewing experience to an interactive one. Users expect to be able to "Like" posts and engage in discussions via "Comments". This requires new database tables, API endpoints, and frontend UI updates.

## Goals / Non-Goals

**Goals:**
- Implement a robust Like/Unlike system.
- Implement a threaded (optional, but keep it simple first) comment system.
- Show counts for likes and comments on post cards and detail pages.
- Ensure only authenticated users can interact.
- Performance: optimize count retrieval.

**Non-Goals:**
- Reply to comments (first level only for now).
- Reaction emojis (just heart/like for now).
- Real-time notifications (out of scope for this change).

## Decisions

### 1. Data Model
- **`PostLike` table**: Composite primary key `(user_id, post_id)` to ensure one like per user per post.
- **`PostComment` table**: `id`, `post_id`, `user_id`, `content`, `created_at`, `updated_at`.
- **Relationship**:
  - `User` has many `Likes` and `Comments`.
  - `Post` has many `Likes` and `Comments`.

### 2. API Endpoints
- `POST /api/v1/posts/{post_id}/likes`: Toggle like (or separate POST/DELETE).
- `GET /api/v1/posts/{post_id}/comments`: Get comments for a post.
- `POST /api/v1/posts/{post_id}/comments`: Add a comment.
- `PATCH /api/v1/comments/{comment_id}`: Edit a comment.
- `DELETE /api/v1/comments/{comment_id}`: Delete a comment.

### 3. Frontend Implementation
- **PostCard**: Add Heart and Message icons with counters.
- **PostDetail**: Add a scrollable comments section and an input field for new comments.
- **Optimistic UI**: Use optimistic updates for likes to ensure a snappy feel.

## Risks / Trade-offs

- **[Risk] Heavy database queries for counts** → **Mitigation**: Use SQL counting or eventually denormalize counts if performance becomes an issue. For now, optimized joins or separate count queries are fine.
- **[Trade-off] Single-level comments** → Keeping it simple speeds up delivery and reduces UI complexity.
