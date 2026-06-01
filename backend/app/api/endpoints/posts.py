from typing import Any, List, Optional
from fastapi import APIRouter, Depends, HTTPException, File, UploadFile, Form
from sqlalchemy.orm import Session, joinedload, selectinload
import uuid
import os

from app import models, schemas
from app.api import deps
from app.db.session import get_db

router = APIRouter()

@router.post("/", response_model=schemas.post.Post)
async def create_post(
    *,
    db: Session = Depends(get_db),
    caption: Optional[str] = Form(None),
    visibility: models.post.PostVisibility = Form(models.post.PostVisibility.PUBLIC),
    pet_id: int = Form(...),
    files: List[UploadFile] = File(...),
    current_user: models.auth.User = Depends(deps.get_current_active_user),
) -> Any:
    """
    Create a new post with multiple images.
    """
    # Check if pet exists and belongs to user
    pet = db.query(models.pet.Pet).filter(models.pet.Pet.id == pet_id).first()
    if not pet:
        raise HTTPException(status_code=404, detail="Pet not found")
    if pet.owner_id != current_user.id:
        raise HTTPException(status_code=403, detail="Not enough privileges")

    # Create post
    post = models.post.Post(
        caption=caption,
        visibility=visibility,
        user_id=current_user.id,
        pet_id=pet_id
    )
    db.add(post)
    db.commit()
    db.refresh(post)

    # Handle media uploads
    os.makedirs(f"static/uploads/posts/{post.id}", exist_ok=True)
    for index, file in enumerate(files):
        if file.content_type not in ["image/jpeg", "image/png"]:
            continue # Skip non-image files
        
        extension = os.path.splitext(file.filename)[1]
        filename = f"{uuid.uuid4()}{extension}"
        file_path = f"static/uploads/posts/{post.id}/{filename}"
        
        with open(file_path, "wb") as buffer:
            buffer.write(await file.read())
        
        media = models.post.PostMedia(
            post_id=post.id,
            url=f"/static/uploads/posts/{post.id}/{filename}",
            order=index
        )
        db.add(media)
    
    db.commit()
    db.refresh(post)
    return post

@router.get("/feed", response_model=schemas.post.PostFeed)
def read_feed(
    db: Session = Depends(get_db),
    skip: int = 0,
    limit: int = 20,
    current_user: Optional[models.auth.User] = Depends(deps.get_current_active_user_optional),
) -> Any:
    """
    Retrieve public posts for the feed.
    """
    # Fetch limit + 1 to check if there are more posts
    posts = db.query(models.post.Post)\
        .options(
            joinedload(models.post.Post.user),
            joinedload(models.post.Post.pet),
            selectinload(models.post.Post.media),
            selectinload(models.post.Post.likes),
            selectinload(models.post.Post.comments)
        )\
        .filter(models.post.Post.visibility == models.post.PostVisibility.PUBLIC)\
        .order_by(models.post.Post.created_at.desc())\
        .offset(skip).limit(limit + 1).all()
    
    has_more = len(posts) > limit
    feed_posts = posts[:limit]
    
    for post in feed_posts:
        post.likes_count = len(post.likes)
        post.comments_count = len(post.comments)
        if current_user:
            post.is_liked = any(like.user_id == current_user.id for like in post.likes)
    
    next_skip = skip + limit if has_more else None
    
    return {
        "posts": feed_posts,
        "next_skip": next_skip,
        "has_more": has_more
    }

@router.get("/{post_id}", response_model=schemas.post.Post)
def read_post(
    post_id: int,
    db: Session = Depends(get_db),
    current_user: Optional[models.auth.User] = Depends(deps.get_current_active_user_optional),
) -> Any:
    """
    Get a specific post by ID.
    """
    post = db.query(models.post.Post).filter(models.post.Post.id == post_id).first()
    if not post:
        raise HTTPException(status_code=404, detail="Post not found")
    
    post.likes_count = len(post.likes)
    post.comments_count = len(post.comments)
    if current_user:
        post.is_liked = any(like.user_id == current_user.id for like in post.likes)
    
    return post

@router.patch("/{post_id}", response_model=schemas.post.Post)
def update_post(
    *,
    db: Session = Depends(get_db),
    post_id: int,
    post_in: schemas.post.PostUpdate,
    current_user: models.auth.User = Depends(deps.get_current_active_user),
) -> Any:
    """
    Update a post.
    """
    post = db.query(models.post.Post).filter(models.post.Post.id == post_id).first()
    if not post:
        raise HTTPException(status_code=404, detail="Post not found")
    if post.user_id != current_user.id:
        raise HTTPException(status_code=403, detail="Not enough privileges")
    
    update_data = post_in.model_dump(exclude_unset=True)
    for field, value in update_data.items():
        setattr(post, field, value)
    
    db.add(post)
    db.commit()
    db.refresh(post)
    return post

@router.delete("/{post_id}", response_model=schemas.post.Post)
def delete_post(
    *,
    db: Session = Depends(get_db),
    post_id: int,
    current_user: models.auth.User = Depends(deps.get_current_active_user),
) -> Any:
    """
    Delete a post.
    """
    post = db.query(models.post.Post).filter(models.post.Post.id == post_id).first()
    if not post:
        raise HTTPException(status_code=404, detail="Post not found")
    if post.user_id != current_user.id:
        raise HTTPException(status_code=403, detail="Not enough privileges")
    
    db.delete(post)
    db.commit()
    return post

# --- Likes ---

@router.post("/{post_id}/like", response_model=schemas.post.PostLike)
def like_post(
    *,
    db: Session = Depends(get_db),
    post_id: int,
    current_user: models.auth.User = Depends(deps.get_current_active_user),
) -> Any:
    """
    Like a post.
    """
    post = db.query(models.post.Post).filter(models.post.Post.id == post_id).first()
    if not post:
        raise HTTPException(status_code=404, detail="Post not found")
    
    like = db.query(models.post.PostLike).filter(
        models.post.PostLike.user_id == current_user.id,
        models.post.PostLike.post_id == post_id
    ).first()
    
    if like:
        raise HTTPException(status_code=400, detail="Post already liked")
    
    like = models.post.PostLike(user_id=current_user.id, post_id=post_id)
    db.add(like)
    db.commit()
    db.refresh(like)
    return like

@router.delete("/{post_id}/like", response_model=schemas.post.PostLike)
def unlike_post(
    *,
    db: Session = Depends(get_db),
    post_id: int,
    current_user: models.auth.User = Depends(deps.get_current_active_user),
) -> Any:
    """
    Unlike a post.
    """
    like = db.query(models.post.PostLike).filter(
        models.post.PostLike.user_id == current_user.id,
        models.post.PostLike.post_id == post_id
    ).first()
    
    if not like:
        raise HTTPException(status_code=404, detail="Like not found")
    
    db.delete(like)
    db.commit()
    return like

# --- Comments ---

@router.get("/{post_id}/comments", response_model=List[schemas.post.PostComment])
def read_comments(
    post_id: int,
    db: Session = Depends(get_db),
    skip: int = 0,
    limit: int = 100,
) -> Any:
    """
    Get comments for a post.
    """
    comments = db.query(models.post.PostComment)\
        .filter(models.post.PostComment.post_id == post_id)\
        .order_by(models.post.PostComment.created_at.asc())\
        .offset(skip).limit(limit).all()
    return comments

@router.post("/{post_id}/comments", response_model=schemas.post.PostComment)
def create_comment(
    *,
    db: Session = Depends(get_db),
    post_id: int,
    comment_in: schemas.post.PostCommentCreate,
    current_user: models.auth.User = Depends(deps.get_current_active_user),
) -> Any:
    """
    Create a comment on a post.
    """
    post = db.query(models.post.Post).filter(models.post.Post.id == post_id).first()
    if not post:
        raise HTTPException(status_code=404, detail="Post not found")
    
    comment = models.post.PostComment(
        content=comment_in.content,
        post_id=post_id,
        user_id=current_user.id
    )
    db.add(comment)
    db.commit()
    db.refresh(comment)
    return comment

@router.patch("/comments/{comment_id}", response_model=schemas.post.PostComment)
def update_comment(
    *,
    db: Session = Depends(get_db),
    comment_id: int,
    comment_in: schemas.post.PostCommentUpdate,
    current_user: models.auth.User = Depends(deps.get_current_active_user),
) -> Any:
    """
    Update a comment.
    """
    comment = db.query(models.post.PostComment).filter(models.post.PostComment.id == comment_id).first()
    if not comment:
        raise HTTPException(status_code=404, detail="Comment not found")
    if comment.user_id != current_user.id:
        raise HTTPException(status_code=403, detail="Not enough privileges")
    
    comment.content = comment_in.content
    db.add(comment)
    db.commit()
    db.refresh(comment)
    return comment

@router.delete("/comments/{comment_id}", response_model=schemas.post.PostComment)
def delete_comment(
    *,
    db: Session = Depends(get_db),
    comment_id: int,
    current_user: models.auth.User = Depends(deps.get_current_active_user),
) -> Any:
    """
    Delete a comment.
    """
    comment = db.query(models.post.PostComment).filter(models.post.PostComment.id == comment_id).first()
    if not comment:
        raise HTTPException(status_code=404, detail="Comment not found")
    if comment.user_id != current_user.id:
        raise HTTPException(status_code=403, detail="Not enough privileges")
    
    db.delete(comment)
    db.commit()
    return comment
