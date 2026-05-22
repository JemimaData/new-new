from fastapi import APIRouter, Query, HTTPException
from typing import Optional
from models.schemas import ProductsResponse, Product, FavoriteToggle, FavoriteResponse

router = APIRouter()

# ─── Mock Database ─────────────────────────────────────────────────────────
PRODUCTS_DB = [
    {"id": 1, "name": "robe longue", "price": 225, "category": "femmes", "fabric": "wax", "image": "https://images.unsplash.com/photo-1590736704728-f4730bb30770?w=300&q=80", "isFavorite": False, "description": "Une robe longue élégante en wax hollandais", "rating": 4.8, "reviews_count": 32},
    {"id": 2, "name": "pantalon ample", "price": 125, "category": "hommes", "fabric": "bazin", "image": "https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=300&q=80", "isFavorite": False, "description": "Pantalon ample confortable en bazin riche", "rating": 4.5, "reviews_count": 18},
    {"id": 3, "name": "jacket en pagne", "price": 125, "category": "hommes", "fabric": "kente", "image": "https://images.unsplash.com/photo-1607006344380-b6775a0824a7?w=300&q=80", "isFavorite": False, "description": "Veste moderne en tissu pagne kente", "rating": 4.7, "reviews_count": 25},
    {"id": 4, "name": "jupe et habit", "price": 125, "category": "femmes", "fabric": "wax", "image": "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=300&q=80", "isFavorite": False, "description": "Ensemble jupe et haut en wax", "rating": 4.6, "reviews_count": 41},
    {"id": 5, "name": "boubou", "price": 135, "category": "hommes", "fabric": "bazin", "image": "https://images.unsplash.com/photo-1605460375648-278bcbd579a6?w=300&q=80", "isFavorite": False, "description": "Boubou traditionnel en bazin riche brodé", "rating": 4.9, "reviews_count": 56},
    {"id": 6, "name": "robe courte", "price": 159, "category": "femmes", "fabric": "soie", "image": "https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03?w=300&q=80", "isFavorite": False, "description": "Robe courte en soie africaine", "rating": 4.4, "reviews_count": 14},
    {"id": 7, "name": "tenue de mariage", "price": 450, "category": "mariage", "fabric": "dentelle", "image": "https://images.unsplash.com/photo-1512499617640-c74ae3a79d37?w=300&q=80", "isFavorite": False, "description": "Tenue de mariage en dentelle et wax", "rating": 5.0, "reviews_count": 8},
    {"id": 8, "name": "costume agbada", "price": 320, "category": "mariage", "fabric": "bazin", "image": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&q=80", "isFavorite": False, "description": "Agbada de cérémonie en bazin riche", "rating": 4.8, "reviews_count": 22},
    {"id": 9, "name": "robe enfant", "price": 75, "category": "enfants", "fabric": "coton", "image": "https://images.unsplash.com/photo-1519457431-44ccd64a579b?w=300&q=80", "isFavorite": False, "description": "Robe colorée pour enfant en coton", "rating": 4.7, "reviews_count": 19},
    {"id": 10, "name": "sac en kente", "price": 89, "category": "accessoires", "fabric": "kente", "image": "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=300&q=80", "isFavorite": False, "description": "Sac à main artisanal en tissu kente", "rating": 4.3, "reviews_count": 11},
]

FAVORITES: set = set()


@router.get("/", response_model=ProductsResponse)
def get_products(
    category: Optional[str] = Query(None, description="Filter by category"),
    fabric: Optional[str] = Query(None, description="Filter by fabric type"),
    min_price: Optional[float] = Query(None, ge=0),
    max_price: Optional[float] = Query(None),
    page: int = Query(1, ge=1),
    per_page: int = Query(6, ge=1, le=50),
):
    """Get products with optional filters"""
    filtered = PRODUCTS_DB.copy()

    if category:
        filtered = [p for p in filtered if p["category"] == category]
    if fabric:
        filtered = [p for p in filtered if p.get("fabric") == fabric]
    if min_price is not None:
        filtered = [p for p in filtered if p["price"] >= min_price]
    if max_price is not None:
        filtered = [p for p in filtered if p["price"] <= max_price]

    total = len(filtered)
    start = (page - 1) * per_page
    end = start + per_page
    paginated = filtered[start:end]

    # Mark favorites
    for p in paginated:
        p["isFavorite"] = p["id"] in FAVORITES

    return ProductsResponse(
        products=[Product(**p) for p in paginated],
        total=total,
        page=page,
        per_page=per_page,
    )


@router.get("/{product_id}", response_model=Product)
def get_product(product_id: int):
    """Get single product by ID"""
    product = next((p for p in PRODUCTS_DB if p["id"] == product_id), None)
    if not product:
        raise HTTPException(status_code=404, detail="Produit introuvable")
    product["isFavorite"] = product_id in FAVORITES
    return Product(**product)


@router.post("/favorites/toggle", response_model=FavoriteResponse)
def toggle_favorite(body: FavoriteToggle):
    """Toggle product favorite status"""
    product_id = body.product_id
    product = next((p for p in PRODUCTS_DB if p["id"] == product_id), None)
    if not product:
        raise HTTPException(status_code=404, detail="Produit introuvable")

    if product_id in FAVORITES:
        FAVORITES.discard(product_id)
        is_fav = False
    else:
        FAVORITES.add(product_id)
        is_fav = True

    return FavoriteResponse(product_id=product_id, is_favorite=is_fav)


@router.get("/favorites/list", response_model=ProductsResponse)
def get_favorites():
    """Get all favorited products"""
    fav_products = [p for p in PRODUCTS_DB if p["id"] in FAVORITES]
    for p in fav_products:
        p["isFavorite"] = True
    return ProductsResponse(
        products=[Product(**p) for p in fav_products],
        total=len(fav_products),
        page=1,
        per_page=len(fav_products),
    )
