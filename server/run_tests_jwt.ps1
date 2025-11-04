$API = 'http://localhost:4000'

Write-Output "1) Registrar empresa (se já existir, erro é esperado)"
try { $r = Invoke-RestMethod -Uri "$API/register-company" -Method Post -Body (@{name='JWT Loja'; email='jwt_company@test.local'; password='jwtpass'; address='Rua JWT, 1'} | ConvertTo-Json) -ContentType 'application/json' -ErrorAction Stop; $r | ConvertTo-Json } catch { Write-Output "(ignorado) $($_.Exception.Message)" }

Write-Output "2) Login empresa para obter token"
$rlogin = Invoke-RestMethod -Uri "$API/login-company" -Method Post -Body (@{email='jwt_company@test.local'; password='jwtpass'} | ConvertTo-Json) -ContentType 'application/json' -ErrorAction Stop
$rlogin | ConvertTo-Json
$token = $rlogin.token
Write-Output "Token length: $($token.Length)"

Write-Output "3) Criar promoção autenticada"
$body = @{ company_id = $rlogin.id; title = 'JWT Promo'; description = 'Criada com JWT'; price = 5.5; valid_until = '2025-12-31' } | ConvertTo-Json
$rcreate = Invoke-RestMethod -Uri "$API/promotions" -Method Post -Body $body -ContentType 'application/json' -Headers @{ Authorization = "Bearer $token" } -ErrorAction Stop
$rcreate | ConvertTo-Json

Write-Output "4) Listar promoções"
$rlist = Invoke-RestMethod -Uri "$API/promotions" -Method Get -ErrorAction Stop
$rlist | ConvertTo-Json

Write-Output 'TESTS_JWT_COMPLETED'