# 📊 ANALYSE COMPLÈTE DU BACKEND MICROSERVICES

## 🏗️ ARCHITECTURE GLOBALE

### Services Détectés

| Service | Port | Base de Données | Rôle |
|---------|------|-----------------|------|
| **Discovery Service (Eureka)** | 8761 | - | Service de découverte |
| **Gateway Service** | 8888 | - | API Gateway avec Circuit Breaker |
| **Service Produit** | 8084 | MongoDB (ProduitsDB) | Gestion des produits |
| **Service Catalog** | 8082 | MySQL (catalogueDB) | Gestion du stock/inventaire |
| **Service Commande** | 8081 | MySQL (service-commande) | Gestion des commandes |
| **Notification Service** | 8083 | - | Envoi d'emails via Kafka |

### Infrastructure

- **Kafka** : Port 9092 (messaging asynchrone)
- **Keycloak** : Port 8080 (authentification OAuth2/OIDC)
- **PostgreSQL** : Pour Keycloak
- **MySQL** : Pour Catalog et Commande
- **MongoDB** : Port 27017/27018 pour Produits

---

## 📡 APIs DÉTECTÉES

### 1. Service Produit (`/api/produits`)

**Entité :** `Produit`
- `id` (String, MongoDB ObjectId)
- `libelle` (String)
- `description` (String)
- `prix` (Double)

**Endpoints :**
- `GET /api/produits` → Liste tous les produits
- `POST /api/produits` → Créer un produit (ProduitRequest)
- `PUT /api/produits/{id}` → Modifier un produit
- `DELETE /api/produits/{id}` → Supprimer un produit

**DTOs :**
- `ProduitRequest` : { id?, libelle, description, prix }
- `ProduitResponse` : { id, libelle, description, prix }

### 2. Service Catalog (`/api/catalogue`)

**Entité :** `Catalogue`
- `id` (Long, auto-generated)
- `skuCode` (String) - Code SKU unique
- `quantite` (Integer) - Stock disponible
- `prix` (Double) - Prix unitaire

**Endpoints :**
- `GET /api/catalogue?skuCode=xxx&skuCode=yyy` → Vérifier le stock pour plusieurs SKUs
  - Retourne : `List<CatalogueReponse>` avec `{ skuCode, estEnStock }`
- `GET /api/catalogue/all` → Liste tous les items du catalogue
  - Retourne : `List<CatalogueItemDto>` avec `{ skuCode, quantite, prix }`

**DTOs :**
- `CatalogueReponse` : { skuCode, estEnStock }
- `CatalogueItemDto` : { skuCode, quantite, prix }

### 3. Service Commande (`/api/commande`)

**Entité :** `Commande`
- `id` (Long, auto-generated)
- `numCommande` (String, UUID)
- `articleLigneCommande` (List<ArticleLigneCommande>)

**Entité :** `ArticleLigneCommande`
- `id` (Long)
- `skucode` (String)
- `prix` (BigDecimal)
- `quantite` (Integer)

**Endpoints :**
- `POST /api/commande` → Créer une commande
  - Body : `CommandeRequest`
  - Retourne : `String` ("la commande etablie avec succes" ou message d'erreur)
  - Circuit Breaker activé avec fallback

**DTOs :**
- `CommandeRequest` : { articleLigneCommandeDtoList, nom, prenom, email }
- `ArticleLigneCommandeDto` : { id?, skucode, prix, quantite }

**Workflow métier :**
1. Reçoit une `CommandeRequest` avec articles et infos client
2. Vérifie le stock via appel synchrone à Service Catalog
3. Si tous les produits sont en stock :
   - Sauvegarde la commande en base
   - Génère un `numCommande` (UUID)
   - Publie un événement Kafka `CommandeEtablieEvent`
4. Sinon : lance une exception

### 4. Notification Service (Kafka Consumer)

**Événement Kafka :** `CommandeEtablieEvent`
- Topic : `commande_etablie`
- Contenu : { numCommande, nom, prenom, email, produits[] }
- Action : Envoi d'email de confirmation via Mailtrap

---

## 🔐 SÉCURITÉ

- **Authentification :** Keycloak OAuth2/OIDC
- **Realm :** `micro-achat-realm`
- **Client :** `micro-achat-client`
- **JWT :** Tous les services vérifient le JWT via `spring.security.oauth2.resourceserver.jwt.issuer-uri`
- **Gateway :** Filtre `AuthorizationHeaderFilter` propage le header Authorization

---

## 🔄 WORKFLOWS MÉTIER DÉTECTÉS

### Workflow Principal : Achat E-Commerce

1. **Consultation Catalogue**
   - Lister les produits (`GET /api/produits`)
   - Voir le stock (`GET /api/catalogue/all`)

2. **Sélection Produits**
   - Utilisateur sélectionne des produits avec quantités
   - Frontend peut vérifier le stock avant commande

3. **Création Commande**
   - Frontend envoie `CommandeRequest` avec :
     - Liste d'articles (skuCode, prix, quantite)
     - Informations client (nom, prenom, email)
   - Backend vérifie le stock
   - Si OK : commande créée + événement Kafka
   - Si KO : erreur retournée

4. **Notification**
   - Service Notification écoute Kafka
   - Envoie email de confirmation automatiquement

---

## 🎯 DOMAINES MÉTIERS IDENTIFIÉS

1. **Gestion Produits** (Product Management)
   - CRUD complet sur les produits
   - Stockage MongoDB

2. **Gestion Inventaire** (Inventory Management)
   - Suivi des stocks par SKU
   - Vérification disponibilité

3. **Gestion Commandes** (Order Management)
   - Création de commandes
   - Validation stock avant commande
   - Génération numéro de commande

4. **Notifications** (Notification)
   - Emails de confirmation
   - Événements asynchrones

---

## 📋 FONCTIONNALITÉS FRONTEND À GÉNÉRER

### Basées sur les APIs réelles :

1. **Module Produits**
   - Liste des produits (GET /api/produits)
   - Création produit (POST /api/produits) - Admin
   - Modification produit (PUT /api/produits/{id}) - Admin
   - Suppression produit (DELETE /api/produits/{id}) - Admin

2. **Module Catalogue/Stock**
   - Consultation stock (GET /api/catalogue/all)
   - Vérification disponibilité avant commande

3. **Module Commande**
   - Panier d'achat (frontend state)
   - Création commande (POST /api/commande)
   - Formulaire client (nom, prenom, email)
   - Gestion erreurs (stock insuffisant, circuit breaker)

4. **Module Authentification**
   - Login Keycloak
   - Gestion tokens JWT
   - Guards de routes

5. **Module Notifications**
   - Affichage confirmation commande
   - Message de succès après création

---

## 🔧 CONFIGURATIONS DÉTECTÉES

### Gateway Routes
- `/api/produits/**` → `lb://SERVICE-PRODUIT`
- `/api/commande/**` → `lb://SERVICE-COMMANDE`
- `/api/catalogue/**` → `lb://SERVICE-CATALOG`

### Circuit Breakers
- Resilience4j configuré sur toutes les routes
- Fallback vers `/fallback/*` en cas d'erreur

### CORS
- Autorise `http://localhost:4200`
- Headers : `*`
- Credentials : `true`

---

## ⚠️ CONTRAINTES ET RÈGLES MÉTIER

1. **Stock obligatoire** : Une commande ne peut être créée que si tous les produits sont en stock
2. **SKU Code** : Les articles de commande utilisent `skucode` (doit correspondre aux SKUs du catalogue)
3. **Authentification requise** : Toutes les APIs nécessitent un JWT valide
4. **Circuit Breaker** : Gestion de la résilience avec fallback messages
5. **Asynchrone** : Les notifications sont envoyées via Kafka (pas de réponse synchrone)

---

## 🎨 RECOMMANDATIONS FRONTEND

1. **Gestion d'état** : Panier en mémoire (Signals ou Service)
2. **Interceptors** : Ajout automatique du token JWT
3. **Error Handling** : Gestion des erreurs Circuit Breaker et stock
4. **Loading States** : Indicateurs de chargement pour chaque appel API
5. **UX** : Feedback visuel immédiat (succès/erreur)

---

**Date d'analyse :** $(date)
**Version Backend :** Spring Boot 3.x, Java 17

