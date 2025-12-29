# Script PowerShell pour démarrer le monitoring
# Usage: .\start-monitoring.ps1

Write-Host "🚀 Démarrage du système de monitoring..." -ForegroundColor Cyan
Write-Host ""

# Étape 1: Vérifier que Docker est en cours d'exécution
Write-Host "1. Vérification de Docker..." -ForegroundColor Yellow
try {
    docker ps | Out-Null
    Write-Host "   ✅ Docker est en cours d'exécution" -ForegroundColor Green
} catch {
    Write-Host "   ❌ Docker n'est pas en cours d'exécution. Veuillez démarrer Docker Desktop." -ForegroundColor Red
    exit 1
}

# Étape 2: Démarrer Prometheus et Grafana
Write-Host ""
Write-Host "2. Démarrage de Prometheus et Grafana..." -ForegroundColor Yellow
docker-compose up -d prometheus grafana

if ($LASTEXITCODE -eq 0) {
    Write-Host "   ✅ Prometheus et Grafana démarrés" -ForegroundColor Green
} else {
    Write-Host "   ❌ Erreur lors du démarrage de Prometheus/Grafana" -ForegroundColor Red
    exit 1
}

# Attendre que les services soient prêts
Write-Host "   ⏳ Attente de 5 secondes pour que les services démarrent..." -ForegroundColor Yellow
Start-Sleep -Seconds 5

# Étape 3: Vérifier les conteneurs
Write-Host ""
Write-Host "3. Vérification des conteneurs..." -ForegroundColor Yellow
docker-compose ps prometheus grafana

# Étape 4: Afficher les URLs
Write-Host ""
Write-Host "📊 URLs du monitoring:" -ForegroundColor Cyan
Write-Host "   Prometheus: http://localhost:9090" -ForegroundColor White
Write-Host "   Grafana:    http://localhost:3000 (admin/admin)" -ForegroundColor White
Write-Host ""

# Étape 5: Instructions
Write-Host "📝 Prochaines étapes:" -ForegroundColor Cyan
Write-Host "   1. Assurez-vous que les services Spring Boot sont démarrés:" -ForegroundColor White
Write-Host "      - service-produit (port 8084)" -ForegroundColor Gray
Write-Host "      - service-commande (port 8081)" -ForegroundColor Gray
Write-Host "      - notification (port 8083)" -ForegroundColor Gray
Write-Host ""
Write-Host "   2. Vérifiez les endpoints Actuator:" -ForegroundColor White
Write-Host "      http://localhost:8084/actuator/prometheus" -ForegroundColor Gray
Write-Host "      http://localhost:8081/actuator/prometheus" -ForegroundColor Gray
Write-Host "      http://localhost:8083/actuator/prometheus" -ForegroundColor Gray
Write-Host ""
Write-Host "   3. Dans Prometheus (http://localhost:9090):" -ForegroundColor White
Write-Host "      - Allez dans Status → Targets" -ForegroundColor Gray
Write-Host "      - Vérifiez que les 3 services sont UP" -ForegroundColor Gray
Write-Host ""
Write-Host "   4. Dans Grafana (http://localhost:3000):" -ForegroundColor White
Write-Host "      - Connectez-vous avec admin/admin" -ForegroundColor Gray
Write-Host "      - Configuration → Data Sources → Add Prometheus" -ForegroundColor Gray
Write-Host "      - URL: http://prometheus:9090" -ForegroundColor Gray
Write-Host ""
Write-Host "✅ Monitoring démarré avec succès!" -ForegroundColor Green

