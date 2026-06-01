## 1. Backend: Data Models and Migrations

- [x] 1.1 Create `PostLike` and `PostComment` models in `backend/app/models/post.py`.
- [x] 1.2 Update `User` and `Post` models with relationships to likes and comments.
- [x] 1.3 Create and run Alembic migration to add `post_likes` and `post_comments` tables.

## 2. Backend: Schemas and API Endpoints

- [x] 2.1 Implement Pydantic schemas for Likes and Comments in `backend/app/schemas/post.py`.
- [x] 2.2 Implement Like/Unlike endpoints in `backend/app/api/endpoints/posts.py`.
- [x] 2.3 Implement Comment CRUD endpoints in `backend/app/api/endpoints/posts.py`.
- [x] 2.4 Update `Post` and `PostFeed` schemas to include `likes_count`, `comments_count`, and `is_liked`.

## 3. Frontend: API Integration and Components

- [x] 3.1 Update `post-api.ts` to include methods for likes and comments.
- [x] 3.2 Update `PostCard` to display like/comment counts and handle "Like" clicks.
- [x] 3.3 Create `CommentList` and `CommentItem` components in `frontend/src/components/posts/`.
- [x] 3.4 Implement `CommentForm` for adding new comments.
- [x] 3.5 Integrate comments section into the Post detail page.

## 4. Validation and Polish

- [x] 4.1 Verify that only authenticated users can like/comment.
- [x] 4.2 Verify that users can only edit/delete their own comments.
- [x] 4.3 Ensure responsive display of the comments section on mobile.
