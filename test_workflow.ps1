$ErrorActionPreference = "Stop"

# Configuration
$KEYCLOAK_URL = "http://localhost:8080"
$REALM = "micro-achat-realm"
$CLIENT_ID = "micro-achat-client"
$CLIENT_SECRET = "SMfo8WbUVwF0C7RXotVGqLsAO9EcgjtJ" # Taken from gateway application.yml
$GATEWAY_URL = "http://localhost:8888"

# User Credentials (You may need to change these or create this user in Keycloak)
$USERNAME = "user1"  # Replace with a valid user in your realm
$PASSWORD = "password" 

Write-Host "1. Getting Access Token from Keycloak..." -ForegroundColor Cyan

try {
    $tokenResponse = Invoke-RestMethod -Method Post -Uri "$KEYCLOAK_URL/realms/$REALM/protocol/openid-connect/token" `
        -Body @{
            client_id     = $CLIENT_ID
            client_secret = $CLIENT_SECRET
            username      = $USERNAME
            password      = $PASSWORD
            grant_type    = "password"
        } `
        -ContentType "application/x-www-form-urlencoded"

    $accessToken = $tokenResponse.access_token
    Write-Host "Success! Token received." -ForegroundColor Green
    # Write-Host "Token: $accessToken" # Uncomment to see full token
}
catch {
    Write-Host "Error getting token. Please check:" -ForegroundColor Red
    Write-Host " - Keycloak is running at $KEYCLOAK_URL"
    Write-Host " - Realm '$REALM' exists"
    Write-Host " - Client '$CLIENT_ID' has 'Direct Access Grants' enabled"
    Write-Host " - User '$USERNAME' exists and password is correct"
    Write-Host "Error Details: $_"
    exit 1
}

Write-Host "`n2. Sending Order Request..." -ForegroundColor Cyan

$orderBody = @{
    articleLigneCommandeDtoList = @(
        @{
            produitId = 1
            quantite = 3
        }
    )
    nom = "TestUser"
    prenom = "TestPrenom"
    email = "test@mailtrap.io" # Using the mailtrap email for verification
} | ConvertTo-Json -Depth 5

try {
    $response = Invoke-RestMethod -Method Post -Uri "$GATEWAY_URL/api/commande" `
        -Headers @{ "Authorization" = "Bearer $accessToken" } `
        -Body $orderBody `
        -ContentType "application/json"

    Write-Host "Response:" -ForegroundColor Green
    Write-Host ($response | ConvertTo-Json -Depth 5)
}
catch {
    Write-Host "Error sending request." -ForegroundColor Red
    Write-Host "Error Details: $_"
    # Print response body if available (often contains error message)
    if ($_.Exception.Response) {
        $reader = New-Object System.IO.StreamReader($_.Exception.Response.GetResponseStream())
        Write-Host "Server Response: $($reader.ReadToEnd())" -ForegroundColor Yellow
    }
}
