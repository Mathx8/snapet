from typing import Any, List
from fastapi import APIRouter, Depends, HTTPException, File, UploadFile
from sqlalchemy.orm import Session
import uuid
import os

from app import models, schemas
from app.api import deps
from app.db.session import get_db

router = APIRouter()

@router.get("/suggestions", response_model=List[schemas.pet.Pet])
def read_pet_suggestions(
    db: Session = Depends(get_db),
    limit: int = 5,
) -> Any:
    """
    Get random pet suggestions.
    """
    # Use func.random() for PostgreSQL or random order for other DBs
    from sqlalchemy.sql import func
    pets = db.query(models.pet.Pet).order_by(func.random()).limit(limit).all()
    return pets

@router.get("/{pet_id}", response_model=schemas.pet.Pet)
def read_pet(
    pet_id: int,
    db: Session = Depends(get_db),
) -> Any:
    """
    Get a specific pet by ID.
    """
    pet = db.query(models.pet.Pet).filter(models.pet.Pet.id == pet_id).first()
    if not pet:
        raise HTTPException(status_code=404, detail="Pet not found")
    return pet

@router.post("/", response_model=schemas.pet.Pet)
def create_pet(
    *,
    db: Session = Depends(get_db),
    pet_in: schemas.pet.PetCreate,
    current_user: models.auth.User = Depends(deps.get_current_active_user),
) -> Any:
    """
    Create a new pet.
    """
    pet = models.pet.Pet(
        **pet_in.model_dump(),
        owner_id=current_user.id
    )
    db.add(pet)
    db.commit()
    db.refresh(pet)
    return pet

@router.patch("/{pet_id}", response_model=schemas.pet.Pet)
def update_pet(
    *,
    db: Session = Depends(get_db),
    pet_id: int,
    pet_in: schemas.pet.PetUpdate,
    current_user: models.auth.User = Depends(deps.get_current_active_user),
) -> Any:
    """
    Update a pet.
    """
    pet = db.query(models.pet.Pet).filter(models.pet.Pet.id == pet_id).first()
    if not pet:
        raise HTTPException(status_code=404, detail="Pet not found")
    if pet.owner_id != current_user.id:
        raise HTTPException(status_code=403, detail="Not enough privileges")
    
    update_data = pet_in.model_dump(exclude_unset=True)
    for field, value in update_data.items():
        setattr(pet, field, value)
    
    db.add(pet)
    db.commit()
    db.refresh(pet)
    return pet

@router.post("/{pet_id}/avatar", response_model=schemas.pet.Pet)
async def upload_pet_avatar(
    *,
    db: Session = Depends(get_db),
    pet_id: int,
    file: UploadFile = File(...),
    current_user: models.auth.User = Depends(deps.get_current_active_user),
) -> Any:
    """
    Upload a pet avatar.
    """
    pet = db.query(models.pet.Pet).filter(models.pet.Pet.id == pet_id).first()
    if not pet:
        raise HTTPException(status_code=404, detail="Pet not found")
    if pet.owner_id != current_user.id:
        raise HTTPException(status_code=403, detail="Not enough privileges")
    
    if file.content_type not in ["image/jpeg", "image/png"]:
        raise HTTPException(status_code=400, detail="Only JPEG and PNG images are allowed")
    
    os.makedirs("static/uploads/pets/avatars", exist_ok=True)
    extension = os.path.splitext(file.filename)[1]
    filename = f"{uuid.uuid4()}{extension}"
    file_path = f"static/uploads/pets/avatars/{filename}"
    
    with open(file_path, "wb") as buffer:
        buffer.write(await file.read())
    
    pet.avatar_url = f"/static/uploads/pets/avatars/{filename}"
    db.add(pet)
    db.commit()
    db.refresh(pet)
    return pet

@router.post("/{pet_id}/photos", response_model=schemas.pet.PetPhoto)
async def upload_pet_photo(
    *,
    db: Session = Depends(get_db),
    pet_id: int,
    file: UploadFile = File(...),
    current_user: models.auth.User = Depends(deps.get_current_active_user),
) -> Any:
    """
    Upload a photo to pet gallery.
    """
    pet = db.query(models.pet.Pet).filter(models.pet.Pet.id == pet_id).first()
    if not pet:
        raise HTTPException(status_code=404, detail="Pet not found")
    if pet.owner_id != current_user.id:
        raise HTTPException(status_code=403, detail="Not enough privileges")
    
    if file.content_type not in ["image/jpeg", "image/png"]:
        raise HTTPException(status_code=400, detail="Only JPEG and PNG images are allowed")
    
    os.makedirs("static/uploads/pets/gallery", exist_ok=True)
    extension = os.path.splitext(file.filename)[1]
    filename = f"{uuid.uuid4()}{extension}"
    file_path = f"static/uploads/pets/gallery/{filename}"
    
    with open(file_path, "wb") as buffer:
        buffer.write(await file.read())
    
    photo = models.pet.PetPhoto(
        pet_id=pet_id,
        url=f"/static/uploads/pets/gallery/{filename}"
    )
    db.add(photo)
    db.commit()
    db.refresh(photo)
    return photo

@router.get("/{pet_id}/posts", response_model=List[schemas.post.Post])
def read_pet_posts(
    pet_id: int,
    db: Session = Depends(get_db),
    skip: int = 0,
    limit: int = 20,
) -> Any:
    """
    Get all posts for a specific pet.
    """
    pet = db.query(models.pet.Pet).filter(models.pet.Pet.id == pet_id).first()
    if not pet:
        raise HTTPException(status_code=404, detail="Pet not found")
    
    posts = db.query(models.post.Post)\
        .filter(models.post.Post.pet_id == pet_id)\
        .filter(models.post.Post.visibility == models.post.PostVisibility.PUBLIC)\
        .order_by(models.post.Post.created_at.desc())\
        .offset(skip).limit(limit).all()
    return posts
