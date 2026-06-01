## ADDED Requirements

### Requirement: Post Creation
The system SHALL allow authenticated users to create posts. A post MUST be associated with one of the user's pets and the user themselves.

#### Scenario: Successful post creation with images
- **WHEN** an authenticated user submits a post with a caption, a selected pet, and one or more images
- **THEN** the system SHALL store the post, associate it with the pet and user, and store the uploaded images

### Requirement: Multi-Image Support
The system SHALL support multiple images per post.

#### Scenario: View post with multiple images
- **WHEN** a user views a post that has multiple images
- **THEN** the system SHALL display all images in a gallery or carousel format

### Requirement: Post Visibility
The system SHALL support different visibility levels for posts (e.g., public, private).

#### Scenario: Public post visibility
- **WHEN** a post is marked as "public"
- **THEN** any user (including non-authenticated ones) SHALL be able to view it

### Requirement: Post Management (Edit/Delete)
The system SHALL allow the post owner to edit the caption or delete the post.

#### Scenario: Delete own post
- **WHEN** a user requests to delete a post they created
- **THEN** the system SHALL remove the post and its associated media from the database and storage
