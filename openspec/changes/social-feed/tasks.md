## 1. Backend Enhancements

- [x] 1.1 Update `read_feed` in `backend/app/api/endpoints/posts.py` to use optimized SQLAlchemy joins (`joinedload`).
- [x] 1.2 Implement a structured feed response schema that includes `posts` and pagination metadata (`next_skip`, `has_more`).
- [x] 1.3 Update `GET /api/v1/posts/feed` to use the new response schema and correctly calculate pagination data.

## 2. Frontend Components

- [x] 2.1 Create `PostSkeleton` component in `frontend/src/components/posts/` that matches the `PostCard` layout.
- [x] 2.2 Implement `Feed` component in `frontend/src/components/posts/` with infinite scroll logic using `IntersectionObserver`.
- [x] 2.3 Update `frontend/src/app/page.tsx` (the home feed) to use the new `Feed` component instead of the static list.

## 3. Performance & Validation

- [x] 3.1 Ensure images in `PostCard` are optimized using Next.js `Image` or standard lazy loading.
- [x] 3.2 Verify that clicking hashtags in the feed works as expected.
- [x] 3.3 Validate the infinite scroll behavior on mobile viewports.
