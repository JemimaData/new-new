from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routers import products, categories, fabrics, testimonials, tailors, auth, search

app = FastAPI(
    title="AWU TCHE API",
    description="Backend API for AWU TCHE - La plateforme de la mode africaine",
    version="1.0.0"
)

# CORS for React Native
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include all routers
app.include_router(products.router, prefix="/api/products", tags=["products"])
app.include_router(categories.router, prefix="/api/categories", tags=["categories"])
app.include_router(fabrics.router, prefix="/api/fabrics", tags=["fabrics"])
app.include_router(testimonials.router, prefix="/api/testimonials", tags=["testimonials"])
app.include_router(tailors.router, prefix="/api/tailors", tags=["tailors"])
app.include_router(auth.router, prefix="/api/auth", tags=["auth"])
app.include_router(search.router, prefix="/api/search", tags=["search"])


@app.get("/")
def root():
    return {
        "message": "Bienvenue sur l'API AWU TCHE",
        "version": "1.0.0",
        "docs": "/docs"
    }


@app.get("/health")
def health_check():
    return {"status": "ok", "service": "awu-tche-api"}
