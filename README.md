# AWU TCHE — Application Mobile

> La plateforme de la mode africaine  
> React Native (Expo) + Python (FastAPI)

---

## Structure du projet

```
awu-tche/
├── App.js                          ← Entrée React Native + Navigation
├── package.json                    ← Dépendances npm
├── src/
│   ├── constants/
│   │   └── colors.js               ← Palette de couleurs & tailles
│   ├── services/
│   │   └── api.js                  ← Client HTTP vers le backend Python
│   ├── screens/
│   │   └── HomeScreen.js           ← Écran principal (assemble tous les composants)
│   └── components/
│       ├── Header.js               ← Barre de navigation + recherche
│       ├── HeroSection.js          ← Bannière hero avec slider
│       ├── SpecialEventSection.js  ← Section événement spécial
│       ├── TendancesSection.js     ← Grille produits + filtres catégories
│       ├── ExplorerParTissu.js     ← Filtres par type de tissu
│       ├── Testimonials.js         ← Carousel témoignages (fond rouge)
│       ├── WhyChooseSection.js     ← 3 avantages AWU TCHE
│       ├── TailorCTASection.js     ← CTA couturiers
│       └── Footer.js               ← Pied de page + newsletter
└── backend/
    ├── main.py                     ← Application FastAPI
    ├── requirements.txt            ← Dépendances Python
    ├── models/
    │   └── schemas.py              ← Modèles Pydantic
    └── routers/
        ├── products.py             ← CRUD Produits + Favoris
        ├── categories.py           ← Catégories
        ├── fabrics.py              ← Types de tissus
        ├── testimonials.py         ← Témoignages
        ├── tailors.py              ← Couturiers
        ├── auth.py                 ← Inscription / Connexion + Newsletter
        └── search.py              ← Recherche globale
```

---

## Installation & Lancement

### 1. Backend Python (FastAPI)

```bash
cd backend

# Créer un environnement virtuel
python -m venv venv
source venv/bin/activate        # macOS/Linux
# ou: venv\Scripts\activate     # Windows

# Installer les dépendances
pip install -r requirements.txt

# Lancer le serveur
uvicorn main:app --reload --port 8000
```

L'API sera disponible sur : **http://localhost:8000**  
Documentation interactive : **http://localhost:8000/docs**

---

### 2. Frontend React Native (Expo)

```bash
# Depuis la racine du projet
npm install

# Lancer l'application
npx expo start
```

Puis scanner le QR code avec :
- **Expo Go** (iOS / Android)
- Appuyer sur `a` pour Android Emulator
- Appuyer sur `i` pour iOS Simulator

---

## API Endpoints

| Méthode | Endpoint | Description |
|---------|----------|-------------|
| GET | `/api/products` | Liste des produits (filtrable) |
| GET | `/api/products/{id}` | Détail d'un produit |
| POST | `/api/products/favorites/toggle` | Ajouter/retirer des favoris |
| GET | `/api/categories` | Toutes les catégories |
| GET | `/api/fabrics` | Types de tissus |
| GET | `/api/testimonials` | Témoignages |
| GET | `/api/tailors` | Liste des couturiers |
| GET | `/api/tailors/{id}` | Détail couturier |
| GET | `/api/search?q=...` | Recherche globale |
| POST | `/api/auth/register` | Inscription |
| POST | `/api/auth/login` | Connexion |
| POST | `/api/auth/subscribe` | Newsletter |

### Exemples de filtres produits

```
GET /api/products?category=femmes
GET /api/products?fabric=wax
GET /api/products?category=mariage&min_price=100&max_price=500
GET /api/products?page=2&per_page=6
```

---

## Configuration

### Changer l'URL du backend

Dans `src/services/api.js`, modifier `BASE_URL` :

```js
// Développement local
const BASE_URL = 'http://localhost:8000/api';

// Production
const BASE_URL = 'https://votre-domaine.com/api';

// Android Emulator (émulateur Android local)
const BASE_URL = 'http://10.0.2.2:8000/api';
```

---

## Palette de couleurs

| Variable | Hex | Usage |
|----------|-----|-------|
| `primary` | `#E8192C` | Boutons, accents, éléments actifs |
| `dark` | `#111111` | Textes principaux |
| `white` | `#FFFFFF` | Fonds |
| `footerBg` | `#1A1A1A` | Pied de page |
| `gray` | `#999999` | Textes secondaires |

---

## Prochaines étapes

- [ ] Ajouter une vraie base de données (PostgreSQL / SQLite)
- [ ] Authentification JWT complète
- [ ] Écran détail produit
- [ ] Écran liste couturiers
- [ ] Panier et système de commande
- [ ] Upload de photos (profil, créations)
- [ ] Notifications push
- [ ] Géolocalisation des couturiers

---

*© 2026 AWU TCHE — All Rights Reserved*
