from fastapi import APIRouter
from models.schemas import CategoriesResponse, Category

router = APIRouter()

CATEGORIES_DB = [
    {"id": "femmes", "label": "FEMMES", "count": 4},
    {"id": "hommes", "label": "HOMMES", "count": 3},
    {"id": "enfants", "label": "ENFANTS", "count": 1},
    {"id": "mariage", "label": "Mariage", "count": 2},
    {"id": "accessoires", "label": "Accessoires", "count": 1},
]


@router.get("/", response_model=CategoriesResponse)
def get_categories():
    """Get all product categories"""
    return CategoriesResponse(categories=[Category(**c) for c in CATEGORIES_DB])
