from fastapi import APIRouter, Query
from models.schemas import SearchResult, Product, Tailor

router = APIRouter()

from routers.products import PRODUCTS_DB
from routers.tailors import TAILORS_DB


@router.get("/", response_model=SearchResult)
def search(q: str = Query(..., min_length=1, description="Search query")):
    """Full-text search across products and tailors"""
    query = q.lower().strip()

    matched_products = [
        p for p in PRODUCTS_DB
        if query in p["name"].lower()
        or query in p.get("description", "").lower()
        or query in p.get("fabric", "").lower()
        or query in p["category"].lower()
    ]

    matched_tailors = [
        t for t in TAILORS_DB
        if query in t["name"].lower()
        or query in t["specialty"].lower()
        or query in t["location"].lower()
    ]

    return SearchResult(
        products=[Product(**p) for p in matched_products],
        tailors=[Tailor(**t) for t in matched_tailors],
        total=len(matched_products) + len(matched_tailors),
        query=q,
    )
