## Why

Snapet users need a way to share updates, photos, and stories about their pets. A robust posts system is the core of social engagement on the platform, allowing owners to post content on behalf of their pets.

## What Changes

- **Backend**:
  - New `Post` model with `caption`, `visibility`, `user_id`, and `pet_id`.
  - New `PostMedia` model to support multiple images per post.
  - API endpoints for CRUD operations on posts.
  - Image upload support for multiple files.
  - Hashtag parsing and storage (optional for now, or stored in caption).
- **Frontend**:
  - Create Post form with multi-image upload and pet selection.
  - Post Feed and individual Post view components.
  - Edit and Delete functionality.
  - Integration with Pet and User profiles.

## Capabilities

### New Capabilities
- `posts-management`: Core CRUD for posts and their media.
- `post-visibility`: Control who can see posts (public/private).

### Modified Capabilities
- `pet-profile`: Display posts related to a specific pet.
- `user-profile`: Display posts created by a user.

## Impact

- **Database**: New tables `posts` and `post_media`.
- **API**: New `/posts` router.
- **Frontend**: New routes `/posts/create`, `/posts/[id]`, and updates to profile pages.
