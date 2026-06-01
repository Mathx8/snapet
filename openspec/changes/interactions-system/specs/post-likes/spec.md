## ADDED Requirements

### Requirement: Like a Post
The system SHALL allow an authenticated user to like a post. A user can only like a post once.

#### Scenario: Successfully like a post
- **WHEN** an authenticated user requests to like a post they haven't liked before
- **THEN** the system SHALL record the like and increment the post's like counter

### Requirement: Unlike a Post
The system SHALL allow an authenticated user to unlike a post they have previously liked.

#### Scenario: Successfully unlike a post
- **WHEN** an authenticated user requests to unlike a post they have liked
- **THEN** the system SHALL remove the like and decrement the post's like counter

### Requirement: Like Count Visibility
The system SHALL include the total number of likes and whether the current user has liked the post when retrieving post details or feed.

#### Scenario: View post with like information
- **WHEN** a user views a post
- **THEN** the system SHALL display the accurate total like count
