from fastapi import APIRouter, HTTPException
from models.schemas import UserRegister, UserLogin, Token, NewsletterSubscribe, SubscribeResponse
import hashlib
import time

router = APIRouter()

# Simple in-memory user store (replace with real DB in production)
USERS_DB = {}
NEWSLETTER_DB = set()
_user_id_counter = 1


def hash_password(password: str) -> str:
    return hashlib.sha256(password.encode()).hexdigest()


def generate_token(user_id: int) -> str:
    raw = f"{user_id}:{time.time()}:awu-tche-secret"
    return hashlib.sha256(raw.encode()).hexdigest()


@router.post("/register", response_model=Token)
def register(body: UserRegister):
    global _user_id_counter
    if body.email in USERS_DB:
        raise HTTPException(status_code=400, detail="Email déjà utilisé")

    user_id = _user_id_counter
    _user_id_counter += 1
    USERS_DB[body.email] = {
        "id": user_id,
        "name": body.name,
        "email": body.email,
        "password_hash": hash_password(body.password),
        "role": body.role,
    }
    token = generate_token(user_id)
    return Token(
        access_token=token,
        user_id=user_id,
        name=body.name,
        role=body.role,
    )


@router.post("/login", response_model=Token)
def login(body: UserLogin):
    user = USERS_DB.get(body.email)
    if not user or user["password_hash"] != hash_password(body.password):
        raise HTTPException(status_code=401, detail="Email ou mot de passe incorrect")

    token = generate_token(user["id"])
    return Token(
        access_token=token,
        user_id=user["id"],
        name=user["name"],
        role=user["role"],
    )


@router.post("/subscribe", response_model=SubscribeResponse)
def subscribe_newsletter(body: NewsletterSubscribe):
    if body.email in NEWSLETTER_DB:
        return SubscribeResponse(success=True, message="Vous êtes déjà abonné(e) !")
    NEWSLETTER_DB.add(body.email)
    return SubscribeResponse(success=True, message="Inscription réussie à la newsletter AWU TCHE !")
