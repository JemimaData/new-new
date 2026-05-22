from pydantic import BaseModel, EmailStr
from typing import Optional, List
from enum import Enum


class GenderEnum(str, Enum):
    femmes = "femmes"
    hommes = "hommes"
    enfants = "enfants"
    mariage = "mariage"
    accessoires = "accessoires"


class FabricEnum(str, Enum):
    wax = "wax"
    bogolan = "bogolan"
    bazin = "bazin"
    kente = "kente"
    indigo = "indigo"
    soie = "soie"
    coton = "coton"
    satin = "satin"
    dentelle = "dentelle"


# ─── Product Models ───────────────────────────────────────────────────────────
class ProductBase(BaseModel):
    name: str
    price: float
    category: str
    fabric: Optional[str] = None
    image: str
    description: Optional[str] = None


class ProductCreate(ProductBase):
    pass


class Product(ProductBase):
    id: int
    isFavorite: bool = False
    tailor_id: Optional[int] = None
    rating: Optional[float] = None
    reviews_count: int = 0

    class Config:
        from_attributes = True


class ProductsResponse(BaseModel):
    products: List[Product]
    total: int
    page: int
    per_page: int


# ─── Category Models ─────────────────────────────────────────────────────────
class Category(BaseModel):
    id: str
    label: str
    count: Optional[int] = None


class CategoriesResponse(BaseModel):
    categories: List[Category]


# ─── Fabric Models ───────────────────────────────────────────────────────────
class Fabric(BaseModel):
    id: str
    label: str
    color: str
    description: Optional[str] = None


class FabricsResponse(BaseModel):
    fabrics: List[Fabric]


# ─── Testimonial Models ──────────────────────────────────────────────────────
class Testimonial(BaseModel):
    id: int
    quote: str
    body: str
    author: str
    avatar: Optional[str] = None
    rating: Optional[float] = 5.0


class TestimonialsResponse(BaseModel):
    testimonials: List[Testimonial]


# ─── Tailor Models ───────────────────────────────────────────────────────────
class Tailor(BaseModel):
    id: int
    name: str
    specialty: str
    gender_focus: str  # "femme", "homme", "both"
    location: str
    rating: float
    reviews_count: int
    image: str
    price_range: str
    available: bool = True


class TailorsResponse(BaseModel):
    tailors: List[Tailor]
    total: int


# ─── Auth Models ─────────────────────────────────────────────────────────────
class UserRegister(BaseModel):
    email: str
    password: str
    name: str
    role: str = "client"  # "client" or "tailor"


class UserLogin(BaseModel):
    email: str
    password: str


class Token(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user_id: int
    name: str
    role: str


# ─── Newsletter ──────────────────────────────────────────────────────────────
class NewsletterSubscribe(BaseModel):
    email: str


class SubscribeResponse(BaseModel):
    success: bool
    message: str


# ─── Favorites ───────────────────────────────────────────────────────────────
class FavoriteToggle(BaseModel):
    product_id: int


class FavoriteResponse(BaseModel):
    product_id: int
    is_favorite: bool


# ─── Search ──────────────────────────────────────────────────────────────────
class SearchResult(BaseModel):
    products: List[Product]
    tailors: List[Tailor]
    total: int
    query: str
