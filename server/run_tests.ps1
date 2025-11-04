$API = 'http://localhost:4000'

Write-Output "1) Registrando usuário..."
$r1 = Invoke-RestMethod -Uri "$API/register-user" -Method Post -Body (@{name='Usuario Teste'; email='user@test.local'; password='senha123'} | ConvertTo-Json) -ContentType 'application/json' -ErrorAction Stop
$r1 | ConvertTo-Json

Write-Output "2) Login usuário..."
$r2 = Invoke-RestMethod -Uri "$API/login-user" -Method Post -Body (@{email='user@test.local'; password='senha123'} | ConvertTo-Json) -ContentType 'application/json' -ErrorAction Stop
$r2 | ConvertTo-Json

Write-Output "3) Registrando empresa..."
$r3 = Invoke-RestMethod -Uri "$API/register-company" -Method Post -Body (@{name='Loja Teste'; email='company@test.local'; password='pass123'; address='Rua A, 123'} | ConvertTo-Json) -ContentType 'application/json' -ErrorAction Stop
$r3 | ConvertTo-Json

Write-Output "4) Login empresa..."
$r4 = Invoke-RestMethod -Uri "$API/login-company" -Method Post -Body (@{email='company@test.local'; password='pass123'} | ConvertTo-Json) -ContentType 'application/json' -ErrorAction Stop
$r4 | ConvertTo-Json

Write-Output "5) Criando promoção..."
$companyId = $r3.id
$r5 = Invoke-RestMethod -Uri "$API/promotions" -Method Post -Body (@{company_id=$companyId; title='Promo Teste'; description='Descrição promo'; price=9.99; valid_until='2025-12-31'} | ConvertTo-Json) -ContentType 'application/json' -ErrorAction Stop
$r5 | ConvertTo-Json

Write-Output "6) Listando promoções..."
$r6 = Invoke-RestMethod -Uri "$API/promotions" -Method Get -ErrorAction Stop
$r6 | ConvertTo-Json

Write-Output "TESTS_COMPLETED"
