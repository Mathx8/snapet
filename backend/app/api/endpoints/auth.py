from datetime import datetime, timedelta
from typing import Any
from fastapi import APIRouter, Depends, HTTPException, Response, status, Cookie
from fastapi.security import OAuth2PasswordRequestForm
from sqlalchemy.orm import Session

from app import models, schemas
from app.api import deps
from app.core import security
from app.core.config import settings
from app.db.session import get_db

router = APIRouter()

@router.post("/register", response_model=schemas.auth.User)
def register(
    *,
    db: Session = Depends(get_db),
    user_in: schemas.auth.UserCreate
) -> Any:
    """
    Create new user.
    """
    user = db.query(models.auth.User).filter(models.auth.User.email == user_in.email).first()
    if user:
        raise HTTPException(
            status_code=400,
            detail="The user with this email already exists in the system.",
        )
    user = db.query(models.auth.User).filter(models.auth.User.username == user_in.username).first()
    if user:
        raise HTTPException(
            status_code=400,
            detail="The user with this username already exists in the system.",
        )
    
    # Get or create default 'user' role
    role = db.query(models.auth.Role).filter(models.auth.Role.name == "user").first()
    if not role:
        role = models.auth.Role(name="user", description="Default user role")
        db.add(role)
        db.flush()

    db_user = models.auth.User(
        email=user_in.email,
        username=user_in.username,
        hashed_password=security.get_password_hash(user_in.password),
        roles=[role]
    )
    db.add(db_user)
    db.commit()
    db.refresh(db_user)
    return db_user

@router.post("/login", response_model=schemas.auth.Token)
def login(
    response: Response,
    db: Session = Depends(get_db),
    form_data: OAuth2PasswordRequestForm = Depends()
) -> Any:
    """
    OAuth2 compatible token login, get an access token for future requests.
    """
    user = db.query(models.auth.User).filter(models.auth.User.email == form_data.username).first()
    if not user:
        user = db.query(models.auth.User).filter(models.auth.User.username == form_data.username).first()
    
    if not user or not security.verify_password(form_data.password, user.hashed_password):
        raise HTTPException(status_code=400, detail="Incorrect email/username or password")
    elif not user.is_active:
        raise HTTPException(status_code=400, detail="Inactive user")
    
    # Create tokens
    access_token_expires = timedelta(minutes=settings.ACCESS_TOKEN_EXPIRE_MINUTES)
    roles = [role.name for role in user.roles]
    access_token = security.create_access_token(
        user.id, roles=roles, expires_delta=access_token_expires
    )
    
    refresh_token_expires = timedelta(days=settings.REFRESH_TOKEN_EXPIRE_DAYS)
    refresh_token = security.create_refresh_token(
        user.id, expires_delta=refresh_token_expires
    )
    
    # Store refresh token in DB
    db_refresh_token = models.auth.RefreshToken(
        token=refresh_token,
        user_id=user.id,
        expires_at=datetime.utcnow() + refresh_token_expires
    )
    db.add(db_refresh_token)
    db.commit()
    
    # Set refresh token cookie
    response.set_cookie(
        key="refresh_token",
        value=refresh_token,
        httponly=True,
        secure=False,  # Set to False if not using HTTPS
        samesite="lax",
        expires=int(refresh_token_expires.total_seconds())
    )
    
    return {
        "access_token": access_token,
        "token_type": "bearer",
    }

@router.post("/refresh", response_model=schemas.auth.Token)
def refresh_token(
    response: Response,
    db: Session = Depends(get_db),
    refresh_token: str = Cookie(None)
) -> Any:
    """
    Refresh access token using refresh token from cookie.
    """
    if not refresh_token:
        raise HTTPException(status_code=401, detail="Refresh token missing")
    
    db_token = db.query(models.auth.RefreshToken).filter(models.auth.RefreshToken.token == refresh_token).first()
    if not db_token or db_token.expires_at < datetime.utcnow():
        if db_token:
            db.delete(db_token)
            db.commit()
        raise HTTPException(status_code=401, detail="Invalid or expired refresh token")
    
    user = db_token.user
    if not user or not user.is_active:
        raise HTTPException(status_code=401, detail="User not found or inactive")
    
    # Create new tokens
    access_token_expires = timedelta(minutes=settings.ACCESS_TOKEN_EXPIRE_MINUTES)
    roles = [role.name for role in user.roles]
    access_token = security.create_access_token(
        user.id, roles=roles, expires_delta=access_token_expires
    )
    
    # Optional: Rotate refresh token
    new_refresh_token_expires = timedelta(days=settings.REFRESH_TOKEN_EXPIRE_DAYS)
    new_refresh_token = security.create_refresh_token(
        user.id, expires_delta=new_refresh_token_expires
    )
    
    # Update DB
    db_token.token = new_refresh_token
    db_token.expires_at = datetime.utcnow() + new_refresh_token_expires
    db.commit()
    
    # Update cookie
    response.set_cookie(
        key="refresh_token",
        value=new_refresh_token,
        httponly=True,
        secure=False,  # Set to False if not using HTTPS
        samesite="lax",
        expires=int(new_refresh_token_expires.total_seconds())
    )
    
    return {
        "access_token": access_token,
        "token_type": "bearer",
    }

@router.post("/logout")
def logout(
    response: Response,
    db: Session = Depends(get_db),
    refresh_token: str = Cookie(None)
):
    """
    Logout and invalidate refresh token.
    """
    if refresh_token:
        db_token = db.query(models.auth.RefreshToken).filter(models.auth.RefreshToken.token == refresh_token).first()
        if db_token:
            db.delete(db_token)
            db.commit()
    
    response.delete_cookie("refresh_token")
    return {"detail": "Successfully logged out"}
