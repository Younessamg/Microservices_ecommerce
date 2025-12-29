# Script pour tester les endpoints Actuator
# Usage: .\test-actuator-endpoints.ps1

Write-Host "🧪 Test des endpoints Actuator..." -ForegroundColor Cyan
Write-Host ""

$services = @(
    @{Name="Service Produit"; Port=8084; Path="/actuator/health"},
    @{Name="Service Produit"; Port=8084; Path="/actuator/prometheus"},
    @{Name="Service Commande"; Port=8081; Path="/actuator/health"},
    @{Name="Service Commande"; Port=8081; Path="/actuator/prometheus"},
    @{Name="Notification Service"; Port=8083; Path="/actuator/health"},
    @{Name="Notification Service"; Port=8083; Path="/actuator/prometheus"}
)

$allSuccess = $true

foreach ($service in $services) {
    $url = "http://localhost:$($service.Port)$($service.Path)"
    Write-Host "Test: $($service.Name) - $url" -ForegroundColor Yellow
    
    try {
        $response = Invoke-WebRequest -Uri $url -Method Get -TimeoutSec 5 -UseBasicParsing
        if ($response.StatusCode -eq 200) {
            Write-Host "   ✅ OK (Status: $($response.StatusCode))" -ForegroundColor Green
        } else {
            Write-Host "   ⚠️  Status: $($response.StatusCode)" -ForegroundColor Yellow
            $allSuccess = $false
        }
    } catch {
        Write-Host "   ❌ ERREUR: $($_.Exception.Message)" -ForegroundColor Red
        $allSuccess = $false
    }
    Write-Host ""
}

if ($allSuccess) {
    Write-Host "✅ Tous les endpoints Actuator sont accessibles!" -ForegroundColor Green
} else {
    Write-Host "❌ Certains endpoints ne sont pas accessibles. Vérifiez que les services sont démarrés." -ForegroundColor Red
}

