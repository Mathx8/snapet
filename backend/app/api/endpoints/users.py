from typing import Any, List, Optional
from fastapi import APIRouter, Depends, HTTPException, File, UploadFile
from sqlalchemy.orm import Session
import uuid
import os

from app import models, schemas
from app.api import deps
from app.db.session import get_db
from app.core import security

router = APIRouter()

@router.get("/", response_model=List[schemas.auth.User])
def read_users(
    db: Session = Depends(get_db),
    skip: int = 0,
    limit: int = 100,
    current_user: models.auth.User = Depends(deps.RoleChecker(["admin"]))
) -> Any:
    """
    Retrieve users. Only accessible by admin.
    """
    users = db.query(models.auth.User).offset(skip).limit(limit).all()
    for user in users:
        user.followers_count = len(user.followers)
        user.following_count = len(user.following)
    return users

@router.get("/me", response_model=schemas.auth.User)
def read_user_me(
    current_user: models.auth.User = Depends(deps.get_current_active_user),
) -> Any:
    """
    Get current user.
    """
    current_user.followers_count = len(current_user.followers)
    current_user.following_count = len(current_user.following)
    return current_user

@router.patch("/me", response_model=schemas.auth.User)
def update_user_me(
    *,
    db: Session = Depends(get_db),
    user_in: schemas.auth.UserUpdate,
    current_user: models.auth.User = Depends(deps.get_current_active_user),
) -> Any:
    """
    Update own user profile.
    """
    if user_in.email is not None:
        current_user.email = user_in.email
    if user_in.username is not None:
        current_user.username = user_in.username
    if user_in.bio is not None:
        current_user.bio = user_in.bio
    if user_in.location is not None:
        current_user.location = user_in.location
    if user_in.password is not None:
        current_user.hashed_password = security.get_password_hash(user_in.password)
    
    db.add(current_user)
    db.commit()
    db.refresh(current_user)
    
    current_user.followers_count = len(current_user.followers)
    current_user.following_count = len(current_user.following)
    return current_user

@router.post("/me/avatar", response_model=schemas.auth.User)
async def upload_avatar(
    *,
    db: Session = Depends(get_db),
    file: UploadFile = File(...),
    current_user: models.auth.User = Depends(deps.get_current_active_user),
) -> Any:
    """
    Upload an avatar for the current user.
    """
    # Validate file type
    if file.content_type not in ["image/jpeg", "image/png"]:
        raise HTTPException(status_code=400, detail="Only JPEG and PNG images are allowed")
    
    # Create unique filename
    extension = os.path.splitext(file.filename)[1]
    filename = f"{uuid.uuid4()}{extension}"
    file_path = f"static/uploads/avatars/{filename}"
    
    # Save file
    with open(file_path, "wb") as buffer:
        buffer.write(await file.read())
    
    # Update user avatar_url
    current_user.avatar_url = f"/static/uploads/avatars/{filename}"
    db.add(current_user)
    db.commit()
    db.refresh(current_user)
    
    current_user.followers_count = len(current_user.followers)
    current_user.following_count = len(current_user.following)
    return current_user

@router.get("/me/stats", response_model=dict)
def read_user_stats(
    db: Session = Depends(get_db),
    current_user: models.auth.User = Depends(deps.get_current_active_user),
) -> Any:
    """
    Get statistics for the current user.
    """
    total_posts = len(current_user.posts)
    
    # Calculate total likes and comments received across all posts
    total_likes_received = 0
    total_comments_received = 0
    
    for post in current_user.posts:
        total_likes_received += len(post.likes)
        total_comments_received += len(post.comments)
        
    return {
        "total_pets": len(current_user.pets),
        "total_posts": total_posts,
        "total_likes_received": total_likes_received,
        "total_comments_received": total_comments_received,
    }

@router.get("/{username}", response_model=schemas.auth.User)
def read_user_by_username(
    username: str,
    db: Session = Depends(get_db),
    current_user: Optional[models.auth.User] = Depends(deps.get_current_active_user_optional),
) -> Any:
    """
    Get a specific user by username.
    """
    user = db.query(models.auth.User).filter(models.auth.User.username == username).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    
    user.followers_count = len(user.followers)
    user.following_count = len(user.following)
    
    if current_user:
        user.is_following = any(follower.id == current_user.id for follower in user.followers)
    
    return user

@router.get("/{username}/pets", response_model=List[schemas.pet.Pet])
def read_user_pets(
    username: str,
    db: Session = Depends(get_db),
) -> Any:
    """
    Get all pets for a specific user.
    """
    user = db.query(models.auth.User).filter(models.auth.User.username == username).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    return user.pets

@router.get("/{username}/posts", response_model=List[schemas.post.Post])
def read_user_posts(
    username: str,
    db: Session = Depends(get_db),
    skip: int = 0,
    limit: int = 20,
) -> Any:
    """
    Get all posts for a specific user.
    """
    user = db.query(models.auth.User).filter(models.auth.User.username == username).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    
    posts = db.query(models.post.Post)\
        .filter(models.post.Post.user_id == user.id)\
        .filter(models.post.Post.visibility == models.post.PostVisibility.PUBLIC)\
        .order_by(models.post.Post.created_at.desc())\
        .offset(skip).limit(limit).all()
    return posts

@router.post("/{user_id}/follow", response_model=schemas.auth.User)
def follow_user(
    *,
    db: Session = Depends(get_db),
    user_id: int,
    current_user: models.auth.User = Depends(deps.get_current_active_user),
) -> Any:
    """
    Follow a user.
    """
    if current_user.id == user_id:
        raise HTTPException(status_code=400, detail="You cannot follow yourself")
    
    user_to_follow = db.query(models.auth.User).filter(models.auth.User.id == user_id).first()
    if not user_to_follow:
        raise HTTPException(status_code=404, detail="User not found")
    
    if user_to_follow in current_user.following:
        raise HTTPException(status_code=400, detail="You are already following this user")
    
    current_user.following.append(user_to_follow)
    db.add(current_user)
    db.commit()
    
    user_to_follow.followers_count = len(user_to_follow.followers)
    user_to_follow.following_count = len(user_to_follow.following)
    user_to_follow.is_following = True
    return user_to_follow

@router.delete("/{user_id}/follow", response_model=schemas.auth.User)
def unfollow_user(
    *,
    db: Session = Depends(get_db),
    user_id: int,
    current_user: models.auth.User = Depends(deps.get_current_active_user),
) -> Any:
    """
    Unfollow a user.
    """
    user_to_unfollow = db.query(models.auth.User).filter(models.auth.User.id == user_id).first()
    if not user_to_unfollow:
        raise HTTPException(status_code=404, detail="User not found")
    
    if user_to_unfollow not in current_user.following:
        raise HTTPException(status_code=400, detail="You are not following this user")
    
    current_user.following.remove(user_to_unfollow)
    db.add(current_user)
    db.commit()
    
    user_to_unfollow.followers_count = len(user_to_unfollow.followers)
    user_to_unfollow.following_count = len(user_to_unfollow.following)
    user_to_unfollow.is_following = False
    return user_to_unfollow
