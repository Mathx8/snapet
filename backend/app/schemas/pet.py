from typing import List, Optional, TYPE_CHECKING
from pydantic import BaseModel, ConfigDict
from datetime import datetime

if TYPE_CHECKING:
    from .auth import User

# Photo schemas
class PetPhotoBase(BaseModel):
    url: str
    caption: Optional[str] = None

class PetPhotoCreate(PetPhotoBase):
    pet_id: int

class PetPhoto(PetPhotoBase):
    id: int
    pet_id: int
    created_at: datetime
    model_config = ConfigDict(from_attributes=True)

# Pet schemas
class PetBase(BaseModel):
    name: str
    species: str
    breed: Optional[str] = None
    age: Optional[int] = None
    bio: Optional[str] = None
    avatar_url: Optional[str] = None

class PetCreate(PetBase):
    pass

class PetUpdate(BaseModel):
    name: Optional[str] = None
    species: Optional[str] = None
    breed: Optional[str] = None
    age: Optional[int] = None
    bio: Optional[str] = None

class Pet(PetBase):
    id: int
    owner_id: int
    owner: Optional["User"] = None
    created_at: datetime
    updated_at: Optional[datetime] = None
    photos: List[PetPhoto] = []
    model_config = ConfigDict(from_attributes=True)
