# 📊 Guide de Configuration du Monitoring - Prometheus & Grafana

Ce guide vous explique comment configurer et utiliser le système de monitoring pour les microservices.

---

## 📋 Prérequis

Avant de commencer, assurez-vous que :
- ✅ Les dépendances ont été ajoutées dans les `pom.xml` (déjà fait)
- ✅ Les fichiers `application.properties` sont configurés (déjà fait)
- ✅ `prometheus.yml` et `docker-compose.yml` sont à jour (déjà fait)
- ✅ Docker est installé et fonctionne
- ✅ Java 17+ et Maven sont installés

---

## 🚀 Étape 1 : Reconstruire les Services Spring Boot

Les dépendances Actuator et Micrometer ont été ajoutées, vous devez reconstruire les services.

### 1.1 Reconstruire les 3 microservices concernés

**Windows PowerShell :**
```powershell
# Reconstruire service-produit
cd service-produit
mvn clean install -DskipTests
cd ..

# Reconstruire service-commande
cd service-commande
mvn clean install -DskipTests
cd ..

# Reconstruire notification
cd notification
mvn clean install -DskipTests
cd ..
```

**Linux/Mac :**
```bash
cd service-produit && mvn clean install -DskipTests && cd ..
cd service-commande && mvn clean install -DskipTests && cd ..
cd notification && mvn clean install -DskipTests && cd ..
```

---

## 🚀 Étape 2 : Démarrer les Services Spring Boot

**Important :** Les services doivent être démarrés AVANT Prometheus pour que les métriques soient disponibles.

### 2.1 Démarrer Discovery Service (Eureka)

Ouvrez un terminal :
```bash
cd discovery_service
mvn spring-boot:run
```
- Port : **8761**
- Vérifiez : http://localhost:8761

### 2.2 Démarrer Service Produit

Ouvrez un **nouveau terminal** :
```bash
cd service-produit
mvn spring-boot:run
```
- Port : **8084**
- Attendez le message "Started ServiceProduitApplication"

### 2.3 Démarrer Service Commande

Ouvrez un **nouveau terminal** :
```bash
cd service-commande
mvn spring-boot:run
```
- Port : **8081**
- Attendez le message "Started DemoApplication"

### 2.4 Démarrer Notification Service

Ouvrez un **nouveau terminal** :
```bash
cd notification
mvn spring-boot:run
```
- Port : **8083**
- Attendez le message "Started NotificationApplication"

---

## 🐳 Étape 3 : Démarrer Prometheus et Grafana

### 3.1 Démarrer Prometheus et Grafana avec Docker Compose

Dans le répertoire racine du projet :
```bash
docker-compose up -d prometheus grafana
```

### 3.2 Vérifier que les conteneurs sont démarrés

```bash
docker-compose ps
```

Vous devriez voir :
- `prometheus` - Status: Up
- `grafana` - Status: Up

---

## ✅ Étape 4 : Vérifier les Endpoints Actuator

Avant de vérifier Prometheus, testez que les endpoints Actuator fonctionnent.

### 4.1 Tester Service Produit (Port 8084)

Ouvrez votre navigateur ou utilisez curl :

**Health Check :**
```
http://localhost:8084/actuator/health
```

**Métriques :**
```
http://localhost:8084/actuator/metrics
```

**Prometheus (format Prometheus) :**
```
http://localhost:8084/actuator/prometheus
```

### 4.2 Tester Service Commande (Port 8081)

```
http://localhost:8081/actuator/health
http://localhost:8081/actuator/metrics
http://localhost:8081/actuator/prometheus
```

### 4.3 Tester Notification Service (Port 8083)

```
http://localhost:8083/actuator/health
http://localhost:8083/actuator/metrics
http://localhost:8083/actuator/prometheus
```

**Résultat attendu :** Vous devriez voir des métriques au format Prometheus (texte avec des lignes comme `http_server_requests_seconds_count{...}`).

---

## 📊 Étape 5 : Vérifier Prometheus

### 5.1 Accéder à Prometheus

Ouvrez votre navigateur :
```
http://localhost:9090
```

### 5.2 Vérifier les Targets (Services surveillés)

1. Cliquez sur **Status** → **Targets** dans le menu
2. Vous devriez voir 3 jobs :
   - `service-produit` → Status: **UP** ✅
   - `service-commande` → Status: **UP** ✅
   - `notification-service` → Status: **UP** ✅

**Si un service est DOWN :**
- Vérifiez que le service Spring Boot est bien démarré
- Vérifiez que le port est correct (8084, 8081, 8083)
- Vérifiez que l'endpoint `/actuator/prometheus` est accessible

### 5.3 Tester une requête PromQL

Dans l'onglet **Graph** de Prometheus, essayez cette requête :
```
jvm_memory_used_bytes{application="microservice-produit"}
```

Ou pour voir toutes les métriques HTTP :
```
http_server_requests_seconds_count
```

---

## 📈 Étape 6 : Configurer Grafana

### 6.1 Accéder à Grafana

Ouvrez votre navigateur :
```
http://localhost:3000
```

### 6.2 Se connecter

- **Username :** `admin`
- **Password :** `admin`
- Cliquez sur **Log in**

Grafana vous demandera de changer le mot de passe (vous pouvez cliquer sur **Skip** pour l'instant).

### 6.3 Ajouter Prometheus comme Data Source

1. Cliquez sur l'icône ⚙️ **Configuration** (menu de gauche)
2. Cliquez sur **Data Sources**
3. Cliquez sur **Add data source**
4. Sélectionnez **Prometheus**

5. **Configuration :**
   - **Name :** `Prometheus` (ou laissez par défaut)
   - **URL :** `http://prometheus:9090` (depuis le conteneur Docker)
     - **OU** `http://host.docker.internal:9090` si la première ne fonctionne pas
   - Laissez les autres options par défaut

6. Cliquez sur **Save & Test**
   - Vous devriez voir : ✅ **Data source is working**

### 6.4 Créer un Dashboard Simple (Optionnel)

1. Cliquez sur **+** (menu de gauche) → **Create** → **Dashboard**
2. Cliquez sur **Add visualization**
3. Sélectionnez votre data source **Prometheus**
4. Dans **Metrics browser**, tapez : `jvm_memory_used_bytes`
5. Cliquez sur **Run query**
6. Cliquez sur **Apply** pour sauvegarder le panneau

---

## 🧪 Étape 7 : Tester le Monitoring

### 7.1 Générer du trafic pour voir des métriques

Vous pouvez utiliser curl ou Postman pour appeler les APIs :

**Service Produit :**
```bash
# Récupérer les produits (nécessite un token JWT)
curl http://localhost:8084/api/produits
```

**Service Commande :**
```bash
# Créer une commande (nécessite un token JWT)
curl -X POST http://localhost:8081/api/commande
```

### 7.2 Vérifier les métriques dans Prometheus

1. Retournez sur http://localhost:9090
2. Dans l'onglet **Graph**, essayez :
   ```
   http_server_requests_seconds_count
   ```
3. Vous devriez voir des métriques augmenter après les appels API

---

## 🔍 Vérification Complète - Checklist

Cochez chaque point pour vérifier que tout fonctionne :

- [ ] Les 3 services Spring Boot sont démarrés (ports 8084, 8081, 8083)
- [ ] Les endpoints `/actuator/prometheus` sont accessibles pour chaque service
- [ ] Prometheus est démarré (http://localhost:9090)
- [ ] Dans Prometheus → Status → Targets, les 3 services sont **UP**
- [ ] Grafana est démarré (http://localhost:3000)
- [ ] Prometheus est configuré comme Data Source dans Grafana
- [ ] Le test de connexion Grafana → Prometheus est réussi

---

## 🐛 Dépannage

### Problème : Les services sont DOWN dans Prometheus

**Solutions :**
1. Vérifiez que les services Spring Boot sont bien démarrés
2. Testez manuellement : `http://localhost:8084/actuator/prometheus` (remplacez le port)
3. Vérifiez que `host.docker.internal` fonctionne sur votre système
   - Sur Windows/Mac : devrait fonctionner
   - Sur Linux : peut nécessiter `--add-host=host.docker.internal:host-gateway` dans docker-compose

### Problème : Grafana ne peut pas se connecter à Prometheus

**Solutions :**
1. Vérifiez que Prometheus est bien démarré : `docker-compose ps`
2. Essayez différentes URLs dans Grafana :
   - `http://prometheus:9090` (nom du service Docker)
   - `http://host.docker.internal:9090` (depuis l'hôte)
   - `http://localhost:9090` (si Grafana n'est pas dans Docker)
3. Vérifiez les logs : `docker-compose logs grafana`

### Problème : Les métriques ne s'affichent pas

**Solutions :**
1. Vérifiez que les services génèrent du trafic (appels API)
2. Attendez quelques secondes (scrape_interval = 15s)
3. Vérifiez dans Prometheus → Status → Targets que les services sont UP

---

## 📚 Ressources Utiles

- **Prometheus Query Language (PromQL) :** https://prometheus.io/docs/prometheus/latest/querying/basics/
- **Grafana Dashboards :** https://grafana.com/grafana/dashboards/
- **Spring Boot Actuator :** https://docs.spring.io/spring-boot/docs/current/reference/html/actuator.html
- **Micrometer Prometheus :** https://micrometer.io/docs/registry/prometheus

---

## ✅ Prochaines Étapes

Une fois le monitoring configuré, vous pouvez :

1. **Importer des dashboards Grafana pré-configurés** pour Spring Boot
2. **Créer des alertes** dans Prometheus
3. **Configurer des notifications** dans Grafana
4. **Ajouter des métriques personnalisées** dans vos services Spring Boot

---

**🎉 Félicitations ! Votre système de monitoring est maintenant configuré !**

