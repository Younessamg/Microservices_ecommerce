# 🏗️ ARCHITECTURE FRONTEND - DÉCISIONS DE CONCEPTION

## 📐 Principes Architecturaux

### 1. Architecture Modulaire par Domaine Métier

**Décision** : Organisation en `features/` par domaine métier détecté dans le backend.

**Justification** :
- Aligné avec l'architecture microservices backend
- Facilite la maintenance et l'évolution
- Permet le lazy loading futur par module

**Structure** :
```
features/
├── products/    → Domaine Produit (Service Produit)
├── cart/        → Domaine Panier (Frontend uniquement)
├── order/       → Domaine Commande (Service Commande)
└── home/        → Page d'accueil
```

### 2. Services API Mappés aux Controllers Backend

**Décision** : Un service Angular par microservice backend.

**Justification** :
- Correspondance 1:1 avec les controllers Java
- Facilite la traçabilité Backend → Frontend
- Documentation claire des endpoints

**Mapping** :
- `ProductApiService` ↔ `ProduitController`
- `CatalogApiService` ↔ `CatalogueController`
- `OrderApiService` ↔ `CommandeController`

### 3. Gestion d'État avec Signals

**Décision** : Utilisation d'Angular Signals pour le panier.

**Justification** :
- Réactivité native Angular 17+
- Performance optimale
- Code plus simple que RxJS pour l'état local

**Implémentation** :
- `CartService` utilise `signal()` et `computed()`
- Pas de dépendance externe (NgRx, Akita, etc.)

### 4. Interceptors pour Cross-Cutting Concerns

**Décision** : Interceptors HTTP pour auth et erreurs.

**Justification** :
- Séparation des préoccupations
- Réutilisable sur toutes les requêtes
- Centralisation de la logique

**Interceptors** :
- `authInterceptor` : Ajoute JWT token
- `errorInterceptor` : Gestion globale erreurs

### 5. Standalone Components

**Décision** : Utilisation exclusive de Standalone Components.

**Justification** :
- Modernité Angular 17+
- Pas de NgModules (simplification)
- Tree-shaking optimal

### 6. Design System avec CSS Variables

**Décision** : Thème via CSS Variables dans `styles.css`.

**Justification** :
- Pas de dépendance externe (Material, Tailwind)
- Contrôle total du design
- Performance (pas de runtime CSS-in-JS)

**Variables** :
- Couleurs : `--color-*`
- Espacements : `--spacing-*`
- Ombres : `--shadow-*`

## 🎨 Design : Style Anime/Futuriste

### Choix Visuels

1. **Fond sombre** : Ambiance cyber/futuriste
2. **Accents néon** : Violet, bleu, rose pour le contraste
3. **Glassmorphism** : Cartes avec backdrop-filter
4. **Glow effects** : Box-shadow avec couleurs néon
5. **Gradients animés** : Texte avec dégradé animé

### Animations

- **Hover** : Transform, scale, glow
- **Loading** : Spinners avec couleurs néon
- **Transitions** : Smooth sur tous les éléments
- **Keyframes** : Float, pulse, glow

## 🔄 Workflow Utilisateur

### Parcours Principal

1. **Accueil** → Présentation, navigation
2. **Produits** → Liste, ajout au panier
3. **Panier** → Gestion articles, formulaire client
4. **Commande** → Validation stock, création
5. **Succès** → Confirmation, email envoyé

### Gestion d'Erreurs

- **Stock insuffisant** : Message clair, pas de commande
- **Circuit Breaker** : Message "Service indisponible"
- **Token expiré** : Redirection login automatique

## 📊 Performance

### Optimisations

1. **Lazy Loading** : Prêt pour modules (non implémenté car standalone)
2. **OnPush** : À ajouter si nécessaire
3. **Signals** : Réactivité optimale
4. **CSS Variables** : Pas de runtime overhead

### Bundle Size

- Pas de dépendances lourdes (Material, etc.)
- Standalone components = tree-shaking optimal
- CSS pur = pas de runtime CSS

## 🔐 Sécurité

### Authentification

- **Keycloak OAuth2/OIDC** : Standard industrie
- **JWT Tokens** : Stockage sessionStorage
- **Guards** : Protection routes
- **Interceptors** : Ajout automatique token

### Validation

- **Frontend** : Validation formulaire HTML5
- **Backend** : Validation métier (stock, etc.)

## 🧪 Testabilité

### Architecture Testable

- **Services** : Injectables, mockables
- **Components** : Standalone, testables isolément
- **Interceptors** : Testables avec HttpClientTestingModule

### À Implémenter

- Unit tests (Jasmine/Karma)
- E2E tests (Cypress/Playwright)
- Integration tests

## 📈 Évolutivité

### Extensibilité

1. **Nouveaux modules** : Ajouter dans `features/`
2. **Nouvelles APIs** : Créer service dans `core/services/api/`
3. **Nouveaux composants** : Standalone, importable partout

### Scalabilité

- Architecture prête pour lazy loading
- Services réutilisables
- Design system extensible

## 🎯 Alignement Backend

### Correspondance Parfaite

- **APIs** : Mappées 1:1
- **DTOs** : Interfaces TypeScript = DTOs Java
- **Workflows** : Identiques au backend
- **Erreurs** : Gestion cohérente

### Pas d'Invention

- Aucune fonctionnalité non supportée par le backend
- Tous les endpoints utilisés existent
- Workflow métier respecté

---

**Date de création** : $(date)
**Version Angular** : 17+
**Architecture** : Standalone Components, Signals, Interceptors

