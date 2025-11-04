$API = 'http://localhost:4000'

Write-Output "1) Ensure company exists (ignore error if exists)"
try { Invoke-RestMethod -Uri "$API/register-company" -Method Post -Body (@{name='Replay Loja'; email='replay_company@test.local'; password='replaypass'; address='Rua Replay, 2'} | ConvertTo-Json) -ContentType 'application/json' -ErrorAction Stop } catch { }

Write-Output "2) Login company -> get refresh1"
$login = Invoke-RestMethod -Uri "$API/login-company" -Method Post -Body (@{email='replay_company@test.local'; password='replaypass'} | ConvertTo-Json) -ContentType 'application/json' -ErrorAction Stop
$login | ConvertTo-Json
$refresh1 = $login.refresh
Write-Output "refresh1 len: $($refresh1.Length)"

Write-Output "3) Call /refresh-token -> rotation to refresh2"
$r1 = Invoke-RestMethod -Uri "$API/refresh-token" -Method Post -Body (@{refresh=$refresh1} | ConvertTo-Json) -ContentType 'application/json' -ErrorAction Stop
$r1 | ConvertTo-Json
$refresh2 = $r1.refresh
Write-Output "refresh2 len: $($refresh2.Length)"

Write-Output "4) Reuse old refresh (should revoke all and return 401)"
try { Invoke-RestMethod -Uri "$API/refresh-token" -Method Post -Body (@{refresh=$refresh1} | ConvertTo-Json) -ContentType 'application/json' -ErrorAction Stop; Write-Output 'UNEXPECTED: old refresh worked' } catch { Write-Output 'Expected fail:'; Write-Output $_.Exception.Message }

Write-Output "5) Try refresh2 (should also fail because server revoked all)"
try { Invoke-RestMethod -Uri "$API/refresh-token" -Method Post -Body (@{refresh=$refresh2} | ConvertTo-Json) -ContentType 'application/json' -ErrorAction Stop; Write-Output 'UNEXPECTED: refresh2 worked' } catch { Write-Output 'Expected fail on refresh2 after revocation:'; Write-Output $_.Exception.Message }

Write-Output 'REPLAY_TESTS_DONE'