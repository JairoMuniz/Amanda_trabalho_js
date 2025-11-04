$API = 'http://localhost:4000'

Write-Output "1) Login empresa existente para obter token (company@test.local or jwt_company@test.local)"
$rlogin = Invoke-RestMethod -Uri "$API/login-company" -Method Post -Body (@{email='jwt_company@test.local'; password='jwtpass'} | ConvertTo-Json) -ContentType 'application/json' -ErrorAction Stop
$rlogin | ConvertTo-Json
$token = $rlogin.token
Write-Output "Token length: $($token.Length)"

Write-Output "2) Criar promoção usando token (simulando frontend que enviaria token)"
$body = @{ title = 'FrontSim Promo'; description = 'Criada via simulação frontend'; price = 7.5; valid_until = '2025-12-31' } | ConvertTo-Json
$rcreate = Invoke-RestMethod -Uri "$API/promotions" -Method Post -Body $body -ContentType 'application/json' -Headers @{ Authorization = "Bearer $token" } -ErrorAction Stop
$rcreate | ConvertTo-Json

Write-Output 'TESTS_FRONT_SIM_COMPLETED'