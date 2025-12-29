# Complete Execution Guide - Microservices E-Commerce Project

This guide will walk you through setting up and running all components of the microservices project.

## 📋 Prerequisites

Before starting, ensure you have the following installed:

- **Java 17** or higher (JDK)
- **Maven 3.6+** (for building Spring Boot services)
- **Node.js 18+** and **npm** (for Angular frontend)
- **Docker** and **Docker Compose** (for infrastructure services)
- **MySQL** (running locally on port 3306)
- **MongoDB** (running locally on port 27018)
- **Git** (for cloning if needed)

### Verify Installations

```bash
java -version          # Should show Java 17+
mvn -version          # Should show Maven 3.6+
node -v               # Should show Node 18+
npm -v                # Should show npm version
docker --version      # Should show Docker version
docker-compose --version
```

---

## 🚀 Step-by-Step Execution Guide

### Step 1: Start Infrastructure Services (Docker Compose)

The project uses Docker Compose for Kafka, Keycloak, and PostgreSQL.

1. **Navigate to project root:**
   ```bash
   cd microservice-project-master
   ```

2. **Start Docker Compose services:**
   ```bash
   docker-compose up -d
   ```

   This will start:
   - **Kafka** (port 9092)
   - **Kafka UI** (port 8086) - http://localhost:8086
   - **Keycloak** (port 8080) - http://localhost:8080
   - **PostgreSQL** (for Keycloak)

3. **Verify services are running:**
   ```bash
   docker-compose ps
   ```

   All services should show as "Up" or "healthy".

4. **Wait for Keycloak to be ready** (about 30-60 seconds):
   - Open http://localhost:8080
   - You should see the Keycloak welcome page

---

### Step 2: Configure Keycloak

Keycloak is used for authentication. You need to set it up before running the application.

#### 2.1 Access Keycloak Admin Console

1. Go to http://localhost:8080
2. Click **Administration Console**
3. Login with:
   - Username: `admin`
   - Password: `admin`

#### 2.2 Create Realm

1. Hover over the realm dropdown (top-left, shows "master")
2. Click **Create Realm**
3. Name: `micro-achat-realm`
4. Click **Create**

#### 2.3 Create Client

1. In the left sidebar, go to **Clients**
2. Click **Create client**
3. **General Settings:**
   - Client type: `OpenID Connect`
   - Client ID: `micro-achat-client`
   - Click **Next**
4. **Capability config:**
   - Enable: `Client authentication` (ON)
   - Enable: `Authorization` (optional)
   - Valid redirect URIs: `http://localhost:4200/*`
   - Web origins: `http://localhost:4200`
   - Click **Next**
5. **Login settings:**
   - Enable: `Direct access grants` (ON) - Important!
   - Click **Save**

#### 2.4 Get Client Secret

1. Go to **Clients** → `micro-achat-client`
2. Click **Credentials** tab
3. Copy the **Client secret** (you'll need this for testing) SMfo8WbUVwF0C7RXotVGqLsAO9EcgjtJ

#### 2.5 Create User

1. Go to **Users** (left sidebar)
2. Click **Create new user**
3. Fill in:
   - Username: `user1`
   - Email: `user1@example.com`
   - First name: `Test`
   - Last name: `User`
   - Enable: `Email Verified` (ON)
   - Click **Create**
4. Set password:
   - Go to **Credentials** tab
   - Click **Set password**
   - Password: `password`
   - Temporary: **OFF** (uncheck)
   - Click **Save**

---

### Step 3: Set Up Databases

#### 3.1 MySQL Setup

The project requires two MySQL databases:

1. **Start MySQL** (if not running):
   ```bash
   # Windows (if installed as service, it should auto-start)
   # Or use MySQL Workbench to start the service
   ```

2. **Create databases:**
   ```sql
   -- Connect to MySQL (root user, no password as per config)
   mysql -u root
   
   -- Create databases
   CREATE DATABASE IF NOT EXISTS service_commande;
   CREATE DATABASE IF NOT EXISTS catalogueDB;
   
   -- Verify
   SHOW DATABASES;
   ```

   The Spring Boot services will auto-create tables on first run (via `spring.jpa.hibernate.ddl-auto=update`).

#### 3.2 MongoDB Setup

1. **Start MongoDB** on port 27018:
   ```bash
   # Windows (if installed as service)
   # Or start manually:
   mongod --port 27018 --dbpath "C:\path\to\your\data\db"
   ```

2. **Verify MongoDB is running:**
   ```bash
   mongo --port 27018
   # Or use MongoDB Compass to connect to localhost:27018
   ```

---

### Step 4: Build Backend Services

Build all Spring Boot services using Maven:

```bash
# From project root, build all services
cd discovery_service ; mvn clean install -DskipTests ; cd ..
cd gateway_service ; mvn clean install -DskipTests ; cd ..
cd service-produit ; mvn clean install -DskipTests ; cd ..
cd service-catalog ; mvn clean install -DskipTests ; cd ..
cd service-commande ; mvn clean install -DskipTests ; cd ..
cd notification ; mvn clean install -DskipTests ; cd ..
```

**Or use a script (Windows PowerShell):**
```powershell
$services = @("discovery_service", "gateway_service", "service-produit", "service-catalog", "service-commande", "notification")
foreach ($service in $services) {
    Write-Host "Building $service..." -ForegroundColor Cyan
    cd $service
    mvn clean install -DskipTests
    cd ..
}
```

---

### Step 5: Start Backend Services (In Order)

**Important:** Start services in this specific order to avoid connection errors.

#### 5.1 Start Discovery Service (Eureka Server)

```bash
cd discovery_service
mvn spring-boot:run
```

- **Port:** 8761
- **URL:** http://localhost:8761
- **Wait for:** "Started DiscoveryServiceApplication" message
- **Verify:** Open http://localhost:8761 - you should see Eureka dashboard

#### 5.2 Start Service Produit (Product Service)

**Open a NEW terminal window:**

```bash
cd service-produit
mvn spring-boot:run
```

- **Port:** 8084
- **Wait for:** Service to register with Eureka
- **Verify:** Check Eureka dashboard at http://localhost:8761 - should see "SERVICE-PRODUIT"

#### 5.3 Start Service Catalog (Catalog Service)

**Open a NEW terminal window:**

```bash
cd service-catalog
mvn spring-boot:run
```

- **Port:** 8082
- **Wait for:** Service to register with Eureka
- **Verify:** Check Eureka dashboard - should see "SERVICE-CATALOG"

#### 5.4 Start Service Commande (Order Service)

**Open a NEW terminal window:**

```bash
cd service-commande
mvn spring-boot:run
```

- **Port:** 8081
- **Wait for:** Service to register with Eureka
- **Verify:** Check Eureka dashboard - should see "SERVICE-COMMANDE"

#### 5.5 Start Notification Service

**Open a NEW terminal window:**

```bash
cd notification
mvn spring-boot:run
```

- **Port:** 8083
- **Wait for:** Service to start and connect to Kafka
- **Verify:** Check logs for "Started NotificationApplication"

#### 5.6 Start Gateway Service

**Open a NEW terminal window:**

```bash
cd gateway_service
mvn spring-boot:run
```

- **Port:** 8888
- **Wait for:** Service to register with Eureka and discover other services
- **Verify:** Check Eureka dashboard - should see "GATEWAY-SERVICE"

---

### Step 6: Set Up Frontend

#### 6.1 Install Dependencies

```bash
cd frontend
npm install
```

#### 6.2 Start Development Server

```bash
npm start
# Or: ng serve
```

- **Port:** 4200
- **URL:** http://localhost:4200
- **Wait for:** "Application bundle generation complete" message

---

### Step 7: Populate Initial Data

Before testing, you need to add some products and catalog entries.

#### 7.1 Add Products (via API or directly in MongoDB)

**Option A: Using API (requires authentication token):**

1. Get a token from Keycloak (see test_workflow.ps1 or use Postman)
2. Create products:
   ```bash
   curl -X POST http://localhost:8888/api/produits \
     -H "Authorization: Bearer YOUR_TOKEN" \
     -H "Content-Type: application/json" \
     -d '{
       "libelle": "Laptop",
       "description": "High performance laptop",
       "prix": 999.99
     }'
   ```

**Option B: Direct MongoDB insertion:**

```javascript
// Connect to MongoDB
mongo --port 27018

// Use the database
use ProduitsDB

// Insert products
db.produit.insertMany([
  {
    libelle: "Laptop",
    description: "High performance laptop",
    prix: 999.99
  },
  {
    libelle: "Smartphone",
    description: "Latest smartphone model",
    prix: 699.99
  },
  {
    libelle: "Tablet",
    description: "10-inch tablet",
    prix: 399.99
  }
])
```

#### 7.2 Add Catalog Entries (Stock)

**Connect to MySQL and insert catalog data:**

```sql
USE catalogueDB;

INSERT INTO t_catalogue (sku_code, quantite, prix) VALUES
('laptop', 10, 999.99),
('smartphone', 15, 699.99),
('tablet', 20, 399.99);
```

**Note:** The SKU codes should match the product libelles (lowercase, spaces replaced with underscores).

---

### Step 8: Test the Application

#### 8.1 Access the Frontend

1. Open browser: http://localhost:4200
2. You should be redirected to Keycloak login
3. Login with:
   - Username: `user1`
   - Password: `password`

#### 8.2 Test Workflow

1. **Browse Products:**
   - After login, you should see the products page
   - Products should load from Service Produit

2. **Add to Cart:**
   - Click "Ajouter au panier" on any product
   - Cart count should increase

3. **Place Order:**
   - Click cart icon or navigate to order page
   - Fill in customer information
   - Click "Confirmer la commande"
   - Should see success page

4. **Check Email:**
   - Notification service should send email via Mailtrap
   - Check Mailtrap inbox (credentials in notification service config)

#### 8.3 Test API Directly (Optional)

Use the provided PowerShell script:

```powershell
.\test_workflow.ps1
```

Or use Postman/curl with authentication token.

---

## 🔍 Verification Checklist

Verify all services are running:

- [ ] **Discovery Service:** http://localhost:8761 (Eureka dashboard shows all services)
- [ ] **Gateway Service:** http://localhost:8888/actuator/health
- [ ] **Service Produit:** Registered in Eureka
- [ ] **Service Catalog:** Registered in Eureka
- [ ] **Service Commande:** Registered in Eureka
- [ ] **Notification Service:** Running and listening to Kafka
- [ ] **Kafka:** Running (check via Kafka UI: http://localhost:8086)
- [ ] **Keycloak:** http://localhost:8080
- [ ] **Frontend:** http://localhost:4200
- [ ] **MySQL:** Both databases created
- [ ] **MongoDB:** Running on port 27018

---

## 🐛 Troubleshooting

### Common Issues

#### 1. Services Not Registering with Eureka

**Problem:** Services don't appear in Eureka dashboard

**Solutions:**
- Ensure Discovery Service is started first
- Check `eureka.client.service-url.defaultZone` in application.properties
- Verify network connectivity
- Check service logs for connection errors

#### 2. Gateway Can't Route to Services

**Problem:** 503 errors when accessing through gateway

**Solutions:**
- Verify services are registered in Eureka
- Check service names match exactly (case-sensitive)
- Verify gateway routes in `application.yml`
- Check circuit breaker status

#### 3. Authentication Errors

**Problem:** 401 Unauthorized errors

**Solutions:**
- Verify Keycloak is running
- Check realm and client configuration
- Verify JWT issuer URI matches Keycloak realm
- Check token is included in requests

#### 4. Database Connection Errors

**Problem:** Services can't connect to MySQL/MongoDB

**Solutions:**
- Verify databases are running
- Check connection strings in `application.properties`
- Verify database credentials
- Check if databases exist

#### 5. Kafka Connection Errors

**Problem:** Notification service can't connect to Kafka

**Solutions:**
- Verify Kafka is running: `docker-compose ps`
- Check Kafka bootstrap servers configuration
- Verify Kafka is accessible on port 9092
- Check Kafka UI: http://localhost:8086

#### 6. Frontend Can't Connect to Backend

**Problem:** CORS errors or connection refused

**Solutions:**
- Verify gateway is running on port 8888
- Check CORS configuration in gateway
- Verify `apiUrl` in `frontend/src/environments/environment.ts`
- Check browser console for errors

---

## 📝 Service URLs Summary

| Service | Port | URL | Notes |
|---------|------|-----|-------|
| Discovery Service | 8761 | http://localhost:8761 | Eureka Dashboard |
| Gateway Service | 8888 | http://localhost:8888 | API Gateway |
| Service Produit | 8084 | http://localhost:8084 | Product Service |
| Service Catalog | 8082 | http://localhost:8082 | Catalog Service |
| Service Commande | 8081 | http://localhost:8081 | Order Service |
| Notification Service | 8083 | http://localhost:8083 | Email Service |
| Frontend | 4200 | http://localhost:4200 | Angular App |
| Keycloak | 8080 | http://localhost:8080 | Auth Server |
| Kafka UI | 8086 | http://localhost:8086 | Kafka Management |

---

## 🛑 Stopping Services

To stop all services:

1. **Stop Frontend:**
   - Press `Ctrl+C` in frontend terminal

2. **Stop Backend Services:**
   - Press `Ctrl+C` in each service terminal (in reverse order)

3. **Stop Docker Services:**
   ```bash
   docker-compose down
   ```

4. **Stop Databases:**
   - Stop MySQL and MongoDB services manually

---

## 📚 Additional Resources

- **Eureka Dashboard:** http://localhost:8761 - View registered services
- **Kafka UI:** http://localhost:8086 - Monitor Kafka topics and messages
- **Keycloak Admin:** http://localhost:8080/admin - Manage users and clients
- **Gateway Actuator:** http://localhost:8888/actuator - Health checks and metrics

---

## ✅ Success Criteria

You've successfully set up the project when:

1. All services are registered in Eureka dashboard
2. Frontend loads and redirects to Keycloak login
3. You can login and see products
4. You can add products to cart
5. You can place an order successfully
6. Email notification is sent (check Mailtrap)

---

**Happy Coding! 🚀**

