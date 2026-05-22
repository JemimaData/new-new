from fastapi import APIRouter
from models.schemas import FabricsResponse, Fabric

router = APIRouter()

FABRICS_DB = [
    {"id": "wax", "label": "Wax hollandais", "color": "#E8192C", "description": "Tissu emblématique de la mode africaine aux motifs colorés"},
    {"id": "bogolan", "label": "Bogolan", "color": "#8B6914", "description": "Tissu malien traditionnel teint à la boue"},
    {"id": "bazin", "label": "Bazin riche", "color": "#1565C0", "description": "Tissu damassé brillant, symbole d'élégance"},
    {"id": "kente", "label": "Kente", "color": "#F9A825", "description": "Tissu tissé ghanéen aux motifs géométriques colorés"},
    {"id": "indigo", "label": "Indigo africain", "color": "#283593", "description": "Tissu teint à l'indigo naturel"},
    {"id": "soie", "label": "Soie", "color": "#9C27B0", "description": "Soie naturelle fine et luxueuse"},
    {"id": "coton", "label": "Coton", "color": "#E8192C", "description": "Coton africain naturel et respirant"},
    {"id": "satin", "label": "Satin", "color": "#00897B", "description": "Satin brillant pour des tenues glamour"},
    {"id": "dentelle", "label": "Dentelle", "color": "#F06292", "description": "Dentelle fine pour mariages et cérémonies"},
]


@router.get("/", response_model=FabricsResponse)
def get_fabrics():
    """Get all fabric types"""
    return FabricsResponse(fabrics=[Fabric(**f) for f in FABRICS_DB])
