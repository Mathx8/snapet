## Why

Snapet is a social network for pets, yet it currently only has user profiles. Pets need their own identities on the platform where owners can showcase their pet's personality, breed, and life through photos and information.

## What Changes

- **Backend**:
  - New `Pet` model with `name`, `species`, `breed`, `age`, `bio`, `avatar_url`, and `owner_id` (ForeignKey to `User`).
  - New `PetPhoto` model for the pet's gallery.
  - CRUD API for pets under `/pets/`.
  - Image upload endpoints for pet avatars and gallery photos.
- **Frontend**:
  - Pet profile pages at `/pets/[pet_id]`.
  - Creation and editing forms for pet profiles.
  - Pet gallery component.
  - Link pet profiles to user profiles.

## Capabilities

### New Capabilities
- `pet-profile`: Basic pet information management.
- `pet-gallery`: Gallery management for pet photos.

### Modified Capabilities
- `user-profile`: List owned pets on the user's profile page.

## Impact

- **Database**: New tables for `pets` and `pet_photos`.
- **API**: New `/pets` router.
- **Frontend**: New routes and components for pet management.
