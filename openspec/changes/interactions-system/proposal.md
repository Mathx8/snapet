## Why

Snapet currently allows users to create and view posts, but there is no way for users to interact with those posts through likes or comments. Adding these interactions is essential for building an active community and increasing user engagement.

## What Changes

- **Backend**: Implement database models, schemas, and API endpoints for managing likes and comments on posts.
- **Frontend**: Add interactive components to the `PostCard` for liking and commenting, and create a comments section for post detail views.
- **Security**: Ensure that only authenticated users can perform like/unlike actions and manage their own comments.

## Capabilities

### New Capabilities
- `post-likes`: Allows users to like and unlike posts, and tracks the total number of likes.
- `post-comments`: Allows users to comment on posts, edit their own comments, and delete their own comments.

### Modified Capabilities
- `posts-system`: Extend post data to include like and comment counts.

## Impact

- **Database**: New tables for `PostLike` and `PostComment`.
- **API**: New endpoints under `/api/v1/posts/{post_id}/likes` and `/api/v1/posts/{post_id}/comments`.
- **Frontend**: Updated `PostCard` and a new `CommentsSection` component.
