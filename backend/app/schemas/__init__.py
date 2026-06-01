from .auth import User, UserCreate, UserUpdate, Token, TokenPayload, RefreshTokenCreate
from .pet import Pet, PetCreate, PetUpdate, PetPhoto, PetPhotoCreate
from .post import Post, PostCreate, PostUpdate, PostMedia, PostMediaCreate, PostComment

# Rebuild models that have forward references
Post.model_rebuild()
PostComment.model_rebuild()
Pet.model_rebuild()
