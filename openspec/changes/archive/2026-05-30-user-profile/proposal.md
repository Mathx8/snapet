## Why

Users need a way to express themselves and manage their identity on Snapet. A profile is central to a social platform, allowing users to share a bio, location, and avatar, while also tracking their social reach through followers and following counts.

## What Changes

- **Backend**:
  - Extend the `User` model or create a `Profile` model with `bio`, `location`, and `avatar_url`.
  - Implement a self-referential many-to-many relationship for `followers` and `following`.
  - Add API endpoints for:
    - Retrieving a user's profile.
    - Updating profile information.
    - Uploading an avatar image.
    - Following/unfollowing users.
    - Listing followers and following.
- **Frontend**:
  - New `/profile/[username]` or `/profile/me` page.
  - Profile edit form with validation.
  - Avatar upload component with preview.
  - Responsive UI for profile header, stats, and info.

## Capabilities

### New Capabilities
- `user-profile`: Profile management including bio, location, and avatar.
- `social-connections`: Follower and following system logic and state.

### Modified Capabilities
- `auth-system`: Link user accounts to their respective profiles.

## Impact

- **Database**: Schema migration for user profile fields and followers relationship.
- **API**: New endpoints under `/users/` and possibly a new `/profile/` router.
- **Frontend**: New routes and components; updates to `AuthContext` to include profile data.
