$API = 'http://localhost:4000'

Write-Output "1) Ensure company exists"
try { $r = Invoke-RestMethod -Uri "$API/register-company" -Method Post -Body (@{name='Rotate Loja'; email='rotate_company@test.local'; password='rotatepass'; address='Rua Rotate, 5'} | ConvertTo-Json) -ContentType 'application/json' -ErrorAction Stop; $r | ConvertTo-Json } catch { Write-Output "(ignorado) $($_.Exception.Message)" }

Write-Output "2) Login company -> get refresh1"
$rlogin = Invoke-RestMethod -Uri "$API/login-company" -Method Post -Body (@{email='rotate_company@test.local'; password='rotatepass'} | ConvertTo-Json) -ContentType 'application/json' -ErrorAction Stop
$rlogin | ConvertTo-Json
$refresh1 = $rlogin.refresh
Write-Output "refresh1 len: $($refresh1.Length)"

Write-Output "3) Call /refresh-token -> get refresh2"
$rnew = Invoke-RestMethod -Uri "$API/refresh-token" -Method Post -Body (@{refresh=$refresh1} | ConvertTo-Json) -ContentType 'application/json' -ErrorAction Stop
$rnew | ConvertTo-Json
$refresh2 = $rnew.refresh
Write-Output "refresh2 len: $($refresh2.Length)"

Write-Output "4) Attempt to use refresh1 again (should fail)"
try { $rfail = Invoke-RestMethod -Uri "$API/refresh-token" -Method Post -Body (@{refresh=$refresh1} | ConvertTo-Json) -ContentType 'application/json' -ErrorAction Stop; $rfail | ConvertTo-Json } catch { Write-Output "Expected fail: $($_.Exception.Message)" }

Write-Output "5) Using refresh2 should work"
$rgood = Invoke-RestMethod -Uri "$API/refresh-token" -Method Post -Body (@{refresh=$refresh2} | ConvertTo-Json) -ContentType 'application/json' -ErrorAction Stop
$rgood | ConvertTo-Json

Write-Output 'TESTS_ROTATION_COMPLETED'