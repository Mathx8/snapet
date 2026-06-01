## ADDED Requirements

### Requirement: Chronological Paginated Feed
The system SHALL provide a chronological feed of public posts that supports pagination to ensure efficient loading of large content sets.

#### Scenario: Fetch first page of feed
- **WHEN** a user requests the first page of the feed with a limit of 20
- **THEN** the system SHALL return the 20 most recent public posts and a `next_skip` value of 20

#### Scenario: Fetch subsequent page of feed
- **WHEN** a user requests the feed with `skip=20` and `limit=20`
- **THEN** the system SHALL return posts 21 through 40 and a `next_skip` value of 40

### Requirement: Infinite Scroll Display
The frontend SHALL implement an infinite scroll mechanism that automatically fetches and appends the next page of posts as the user scrolls near the bottom of the feed.

#### Scenario: Scroll to bottom triggers load
- **WHEN** the user scrolls to the bottom of the feed and more posts are available
- **THEN** the frontend SHALL display a loading state and fetch the next page of posts

### Requirement: Loading Skeletons
The frontend SHALL display loading skeletons while fetching feed content to provide immediate visual feedback and reduce layout shifts.

#### Scenario: Display skeletons during initial load
- **WHEN** the feed page is first opened and data is being fetched
- **THEN** the system SHALL display at least 3 post skeletons
