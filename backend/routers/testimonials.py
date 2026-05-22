from fastapi import APIRouter
from models.schemas import TestimonialsResponse, Testimonial

router = APIRouter()

TESTIMONIALS_DB = [
    {
        "id": 1,
        "quote": "Je trouve toujours le bon couturier pour mes tenues.",
        "body": "Depuis j'utilise AWU TCHE plus de soucis, j'ai trouvé ici perfectionnement ma tenue comme je l'ai imaginé et dans les délais et ça c'a pas de prix",
        "author": "Nonvignon Jemima",
        "rating": 5.0,
    },
    {
        "id": 2,
        "quote": "Une plateforme magnifique pour la mode africaine !",
        "body": "J'ai trouvé le couturier parfait pour mon mariage grâce à AWU TCHE. Le résultat était au-delà de mes espérances. Je recommande vivement !",
        "author": "Aminata Diallo",
        "rating": 5.0,
    },
    {
        "id": 3,
        "quote": "Service exceptionnel et couturiers de qualité.",
        "body": "AWU TCHE m'a permis de trouver un couturier qui comprend parfaitement mon style. Les tenues sont toujours parfaites et livrées dans les délais.",
        "author": "Kofi Mensah",
        "rating": 4.8,
    },
]


@router.get("/", response_model=TestimonialsResponse)
def get_testimonials():
    """Get all testimonials"""
    return TestimonialsResponse(
        testimonials=[Testimonial(**t) for t in TESTIMONIALS_DB]
    )
