from typing import List, Optional
from pydantic import BaseModel, EmailStr, ConfigDict
from datetime import datetime

# Shared properties
class UserBase(BaseModel):
    email: Optional[EmailStr] = None
    username: Optional[str] = None
    is_active: Optional[bool] = True
    bio: Optional[str] = None
    location: Optional[str] = None
    avatar_url: Optional[str] = None

# Properties to receive via API on creation
class UserCreate(UserBase):
    email: EmailStr
    username: str
    password: str

# Properties to receive via API on update
class UserUpdate(BaseModel):
    email: Optional[EmailStr] = None
    username: Optional[str] = None
    password: Optional[str] = None
    bio: Optional[str] = None
    location: Optional[str] = None

# Role schemas
class RoleBase(BaseModel):
    name: str
    description: Optional[str] = None

class Role(RoleBase):
    id: int
    model_config = ConfigDict(from_attributes=True)

# User response schema
class User(UserBase):
    id: int
    created_at: datetime
    roles: List[Role] = []
    followers_count: int = 0
    following_count: int = 0
    is_following: Optional[bool] = None
    model_config = ConfigDict(from_attributes=True)

# Token schemas
class Token(BaseModel):
    access_token: str
    token_type: str

class TokenPayload(BaseModel):
    sub: Optional[int] = None
    roles: List[str] = []

class RefreshTokenCreate(BaseModel):
    token: str
    user_id: int
    expires_at: datetime
