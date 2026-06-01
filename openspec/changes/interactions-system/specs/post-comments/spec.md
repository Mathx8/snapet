## ADDED Requirements

### Requirement: Create Comment
The system SHALL allow an authenticated user to add comments to a post.

#### Scenario: Successfully add a comment
- **WHEN** an authenticated user submits a comment on a post
- **THEN** the system SHALL store the comment and associate it with the post and the user

### Requirement: Edit Own Comment
The system SHALL allow an authenticated user to edit their own comments.

#### Scenario: Successfully edit own comment
- **WHEN** a user requests to edit a comment they authored
- **THEN** the system SHALL update the comment content and record the update time

### Requirement: Delete Own Comment
The system SHALL allow an authenticated user to delete their own comments.

#### Scenario: Successfully delete own comment
- **WHEN** a user requests to delete a comment they authored
- **THEN** the system SHALL remove the comment from the system

### Requirement: Comment Visibility
The system SHALL display comments for a post in chronological order.

#### Scenario: View comments on a post
- **WHEN** a user views a post's comments
- **THEN** the system SHALL display the comments with author information and timestamps
