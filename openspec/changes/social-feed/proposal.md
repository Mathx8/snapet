## Why

Snapet currently has a basic feed endpoint, but it lacks robust pagination, optimized loading, and a polished frontend experience with infinite scrolling and skeletons. Users need a smooth way to discover content from all public pets to drive engagement and provide a modern social media feel.

## What Changes

- **Backend**: Enhance the feed endpoint to support robust pagination and optimized joining of user/pet data.
- **Frontend**: Implement a dedicated feed page (or update the home page) with infinite scroll, loading skeletons, and responsive, mobile-first design.
- **Media**: Ensure images are lazily loaded and optimized for the feed context.

## Capabilities

### New Capabilities
- `social-feed`: Provides a centralized, paginated view of public pet posts with infinite scroll and discovery features.

### Modified Capabilities
- `posts-system`: Extend post data retrieval to include more context needed for the feed (e.g., owner and pet details in a single query).

## Impact

- **API**: `GET /api/v1/posts/feed` will be optimized and used by the new infinite scroll logic.
- **Frontend**: New components for `Feed`, `FeedSkeleton`, and `InfiniteScroll`.
- **Performance**: Improved backend query performance and frontend rendering efficiency.
