from typing import List, Optional, TYPE_CHECKING
from pydantic import BaseModel, ConfigDict
from datetime import datetime
from app.models.post import PostVisibility

if TYPE_CHECKING:
    from .auth import User
    from .pet import Pet

# Media schemas
class PostMediaBase(BaseModel):
    url: str
    order: int = 0

class PostMediaCreate(PostMediaBase):
    pass

class PostMedia(PostMediaBase):
    id: int
    post_id: int
    created_at: datetime
    model_config = ConfigDict(from_attributes=True)

# Like schemas
class PostLike(BaseModel):
    user_id: int
    post_id: int
    created_at: datetime
    model_config = ConfigDict(from_attributes=True)

# Comment schemas
class PostCommentBase(BaseModel):
    content: str

class PostCommentCreate(PostCommentBase):
    pass

class PostCommentUpdate(PostCommentBase):
    pass

class PostComment(PostCommentBase):
    id: int
    post_id: int
    user_id: int
    created_at: datetime
    updated_at: Optional[datetime] = None
    
    user: Optional["User"] = None
    
    model_config = ConfigDict(from_attributes=True)

# Post schemas
class PostBase(BaseModel):
    caption: Optional[str] = None
    visibility: PostVisibility = PostVisibility.PUBLIC
    pet_id: int

class PostCreate(PostBase):
    pass

class PostUpdate(BaseModel):
    caption: Optional[str] = None
    visibility: Optional[PostVisibility] = None

class Post(PostBase):
    id: int
    user_id: int
    created_at: datetime
    updated_at: Optional[datetime] = None
    media: List[PostMedia] = []
    
    # Interaction counts
    likes_count: int = 0
    comments_count: int = 0
    is_liked: bool = False
    
    # Optional relationships to include in response
    user: Optional["User"] = None
    pet: Optional["Pet"] = None
    
    model_config = ConfigDict(from_attributes=True)

class PostFeed(BaseModel):
    posts: List[Post]
    next_skip: Optional[int] = None
    has_more: bool
