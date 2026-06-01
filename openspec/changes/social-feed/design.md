## Context

Snapet currently has a basic `GET /api/v1/posts/feed` endpoint that returns public posts. However, it doesn't support structured pagination (returning next offsets) and is not optimized for fetching related user and pet data, leading to N+1 query problems in the future. The frontend lacks a proper infinite scroll mechanism and loading state visual feedback.

## Goals / Non-Goals

**Goals:**
- Implement a paginated backend API for the social feed.
- Optimize database queries to fetch posts, pets, and users in a single round-trip.
- Create a responsive, infinite-scrolling feed on the frontend.
- Implement loading skeletons for a better perceived performance.
- Mobile-first design for the feed.

**Non-Goals:**
- Algorithmic personalized feed (keep it chronological for now).
- Post filters (e.g., filter by species).
- Video autoplay.

## Decisions

### 1. API Pagination Pattern
- **Decision**: Use `skip` and `limit` based pagination, but return a structured response including `has_more` or `next_skip`.
- **Rationale**: Simplifies frontend logic for tracking the next page.

### 2. Backend Query Optimization
- **Decision**: Use SQLAlchemy's `joinedload` for `Post.user` and `Post.pet`, and `selectinload` for `Post.media`.
- **Rationale**: Prevents N+1 queries when rendering the feed, as each post requires its owner and pet information.

### 3. Frontend Infinite Scroll
- **Decision**: Use a custom hook with the native `IntersectionObserver` API.
- **Rationale**: Avoids extra dependencies while providing a performant way to trigger loading when the user reaches the end of the list.

### 4. Visual Feedback
- **Decision**: Implement `PostSkeleton` component that mimics the `PostCard` layout.
- **Rationale**: Reduces layout shift and provides immediate feedback during data fetching.

## Risks / Trade-offs

- **[Risk] High memory usage with infinite scroll** → **Mitigation**: Limit the total number of posts kept in state or implement windowing if the feed grows extremely large (future optimization).
- **[Trade-off] Chronological vs. Engagement-based** → **Trade-off**: Chronological is simpler to implement and predictable, though it may not surface the "best" content first.
