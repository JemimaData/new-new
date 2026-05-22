from fastapi import APIRouter, Query
from typing import Optional
from models.schemas import TailorsResponse, Tailor

router = APIRouter()

TAILORS_DB = [
    {"id": 1, "name": "Mama Kofi", "specialty": "Robes & Tenues féminines", "gender_focus": "femme", "location": "Cotonou", "rating": 4.9, "reviews_count": 87, "image": "https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=300&q=80", "price_range": "$80–$350", "available": True},
    {"id": 2, "name": "Kwame Asante", "specialty": "Boubous & Costumes", "gender_focus": "homme", "location": "Abidjan", "rating": 4.8, "reviews_count": 62, "image": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&q=80", "price_range": "$100–$500", "available": True},
    {"id": 3, "name": "Ama Serwaa", "specialty": "Tenues de mariage", "gender_focus": "both", "location": "Lomé", "rating": 5.0, "reviews_count": 45, "image": "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=300&q=80", "price_range": "$200–$800", "available": True},
    {"id": 4, "name": "Ibrahim Touré", "specialty": "Wax & Pagne", "gender_focus": "both", "location": "Dakar", "rating": 4.7, "reviews_count": 73, "image": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&q=80", "price_range": "$60–$280", "available": False},
]


@router.get("/", response_model=TailorsResponse)
def get_tailors(
    gender: Optional[str] = Query(None, description="Filter by gender focus: femme, homme, both"),
    location: Optional[str] = Query(None),
    available: Optional[bool] = Query(None),
):
    """Get all tailors with optional filters"""
    filtered = TAILORS_DB.copy()
    if gender:
        filtered = [t for t in filtered if t["gender_focus"] == gender or t["gender_focus"] == "both"]
    if location:
        filtered = [t for t in filtered if location.lower() in t["location"].lower()]
    if available is not None:
        filtered = [t for t in filtered if t["available"] == available]

    return TailorsResponse(
        tailors=[Tailor(**t) for t in filtered],
        total=len(filtered)
    )


@router.get("/{tailor_id}", response_model=Tailor)
def get_tailor(tailor_id: int):
    from fastapi import HTTPException
    t = next((t for t in TAILORS_DB if t["id"] == tailor_id), None)
    if not t:
        raise HTTPException(status_code=404, detail="Couturier introuvable")
    return Tailor(**t)
