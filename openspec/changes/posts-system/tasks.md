## 1. Backend Implementation

- [x] 1.1 Create `Post` and `PostMedia` models in `backend/app/models/post.py`.
- [x] 1.2 Register models in `backend/app/db/base.py` and update `User` and `Pet` models with relationships.
- [x] 1.3 Create and run Alembic migration.
- [x] 1.4 Implement `Post` schemas in `backend/app/schemas/post.py`.
- [x] 1.5 Implement `/posts` endpoints in `backend/app/api/endpoints/posts.py`.
- [x] 1.6 Add `GET /pets/{pet_id}/posts` and global feed endpoints.
- [x] 1.7 Integrate `posts` router into `backend/app/api/api.py`.
- [x] 1.8 Implement `GET /users/{username}/posts` in `backend/app/api/endpoints/users.py`.

## 2. Frontend Implementation

- [x] 2.1 Define `Post` types in `frontend/src/types/post.ts`.
- [x] 2.2 Create `post-api.ts` in `frontend/src/lib/`.
- [x] 2.3 Create `CreatePostForm` component with multi-image preview.
- [x] 2.4 Create `PostCard` and `PostGallery` components.
- [x] 2.5 Create pages for Create, View, and Edit Post.
- [x] 2.6 Integrate posts into User and Pet profile pages.
- [x] 2.7 Implement `EditPostForm` and hashtag highlighting.

## 3. Validation

- [x] 3.1 Verify multi-image upload and validation.
- [x] 3.2 Verify post creation and correct associations.
- [x] 3.3 Ensure responsive display of post media.
