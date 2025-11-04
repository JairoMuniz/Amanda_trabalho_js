$API = 'http://localhost:4000'

Write-Output "1) Registrar empresa refresh_test (pode já existir)"
try { $r = Invoke-RestMethod -Uri "$API/register-company" -Method Post -Body (@{name='Refresh Loja'; email='refresh_company@test.local'; password='refreshpass'; address='Rua Refresh, 9'} | ConvertTo-Json) -ContentType 'application/json' -ErrorAction Stop; $r | ConvertTo-Json } catch { Write-Output "(ignorado) $($_.Exception.Message)" }

Write-Output "2) Login empresa para obter refresh token"
$rlogin = Invoke-RestMethod -Uri "$API/login-company" -Method Post -Body (@{email='refresh_company@test.local'; password='refreshpass'} | ConvertTo-Json) -ContentType 'application/json' -ErrorAction Stop
$rlogin | ConvertTo-Json
$refresh = $rlogin.refresh
$token = $rlogin.token
Write-Output "refresh length: $($refresh.Length)"

Write-Output "3) Wait 1s then refresh access token using /refresh-token"
Start-Sleep -Seconds 1
$rnew = Invoke-RestMethod -Uri "$API/refresh-token" -Method Post -Body (@{refresh=$refresh} | ConvertTo-Json) -ContentType 'application/json' -ErrorAction Stop
$rnew | ConvertTo-Json

Write-Output "4) Logout (revoke refresh token)"
$rout = Invoke-RestMethod -Uri "$API/logout" -Method Post -Body (@{refresh=$refresh} | ConvertTo-Json) -ContentType 'application/json' -ErrorAction Stop
$rout | ConvertTo-Json

Write-Output "5) Trying to refresh again (should fail)"
try { $rfail = Invoke-RestMethod -Uri "$API/refresh-token" -Method Post -Body (@{refresh=$refresh} | ConvertTo-Json) -ContentType 'application/json' -ErrorAction Stop; $rfail | ConvertTo-Json } catch { Write-Output "Expected failure: $($_.Exception.Message)" }

Write-Output 'TESTS_REFRESH_COMPLETED'