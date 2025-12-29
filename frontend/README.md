# 🎨 Frontend Angular - Micro-Achat

Frontend Angular moderne (v17+) pour la plateforme e-commerce Micro-Achat avec design anime/futuriste.

## 📋 Architecture

### Structure Modulaire

```
src/app/
├── core/                    # Code partagé
│   ├── models/             # Modèles de données (mappés depuis backend)
│   ├── services/           # Services métier
│   │   ├── api/           # Services API (mappés aux controllers backend)
│   │   └── cart.service.ts # Gestion du panier (Signals)
│   ├── interceptors/      # Interceptors HTTP
│   └── utils/             # Utilitaires
├── features/               # Modules par domaine métier
│   ├── auth/              # Authentification
│   ├── home/              # Page d'accueil
│   ├── products/          # Gestion produits
│   ├── cart/              # Panier
│   └── order/             # Commandes
└── auth/                  # Configuration Keycloak
```

## 🎯 Fonctionnalités

### Basées sur les APIs Backend Réelles

1. **Gestion Produits** (`/api/produits`)
   - Liste des produits
   - Création, modification, suppression (admin)

2. **Gestion Catalogue/Stock** (`/api/catalogue`)
   - Consultation du stock
   - Vérification disponibilité

3. **Gestion Commandes** (`/api/commande`)
   - Panier d'achat
   - Création de commande avec validation stock
   - Gestion erreurs (Circuit Breaker)

4. **Authentification**
   - Keycloak OAuth2/OIDC
   - JWT tokens automatiques
   - Guards de routes

## 🚀 Installation

```bash
# Installer les dépendances
npm install

# Démarrer le serveur de développement
npm start

# Build production
npm run build
```

## 🎨 Design System

### Palette de Couleurs

- **Fond sombre** : `#0a0a0f`, `#1a1a2e`
- **Accents néon** :
  - Violet : `#8b5cf6`
  - Bleu : `#3b82f6`
  - Rose : `#ec4899`
  - Cyan : `#06b6d4`

### Composants UI

- **Cartes** : Glassmorphism avec effets glow
- **Boutons** : Gradients animés, effets hover
- **Formulaires** : Inputs avec focus glow
- **Animations** : Transitions fluides, loading states

## 🔧 Configuration

### Environment

Voir `src/environments/environment.ts` :

```typescript
export const environment = {
  production: false,
  keycloak: {
    issuer: 'http://localhost:8080/realms/micro-achat-realm',
    clientId: 'micro-achat-client',
    secret: 'SMfo8WbUVwF0C7RXotVGqLsAO9EcgjtJ',
    redirectUri: 'http://localhost:4200',
  },
  apiUrl: 'http://localhost:8888'
};
```

### Interceptors

- **authInterceptor** : Ajoute automatiquement le JWT token
- **errorInterceptor** : Gestion globale des erreurs HTTP

## 📡 Mapping Backend → Frontend

| Backend API | Frontend Service | Composant |
|------------|-----------------|------------|
| `GET /api/produits`` | `ProductApiService.getAllProduits()` | `ProductsListComponent` |
| `POST /api/produits`` | `ProductApiService.createProduit()` | (Admin) |
| `GET /api/catalogue?skuCode=...` | `CatalogApiService.checkStock()` | `CartPageComponent` |
| `GET /api/catalogue/all` | `CatalogApiService.getAllCatalogueItems()` | (Futur) |
| `POST /api/commande` | `OrderApiService.createCommande()` | `CartPageComponent` |

## 🛠️ Technologies

- **Angular** 17+ (Standalone Components)
- **Signals** pour la réactivité (panier)
- **RxJS** pour les appels API
- **Keycloak** pour l'authentification
- **CSS Variables** pour le thème
- **Standalone Components** (pas de NgModules)

## 📝 Routes

- `/` - Page d'accueil
- `/login` - Connexion Keycloak
- `/products` - Liste des produits
- `/cart` - Panier et commande
- `/order-success` - Confirmation commande

## 🎭 Animations

- **Loading states** : Spinners animés
- **Hover effects** : Transform, glow, scale
- **Transitions** : Smooth animations sur tous les éléments
- **Gradients animés** : Texte avec dégradé animé

## 🔐 Sécurité

- Toutes les routes (sauf `/login`) sont protégées par `authGuard`
- Token JWT ajouté automatiquement via interceptor
- Redirection automatique si token invalide

## 🐛 Gestion d'Erreurs

- **401** : Redirection vers login
- **503** : Message Circuit Breaker
- **Autres** : Messages utilisateur clairs

## 📦 État de l'Application

- **Panier** : Géré avec Signals (réactif)
- **Produits** : Chargés depuis l'API
- **Stock** : Vérifié avant commande

## 🚧 Améliorations Futures

1. **Module Admin** : CRUD complet produits
2. **Historique Commandes** : Liste des commandes passées
3. **Recherche/Filtres** : Recherche de produits
4. **Notifications** : Toast notifications pour feedback
5. **PWA** : Support Progressive Web App

---

**Développé avec ❤️ pour Micro-Achat**
