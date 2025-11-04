# Promo App - Instruções de execução

Rápido guia para instalar e rodar a aplicação (backend + frontend) localmente no Windows (PowerShell).

## Backend (server)

1. Abra PowerShell e vá para a pasta do servidor:

```powershell
cd C:\Aprendizado\Amanda_trabalho_js\server
```

2. Instale dependências e inicialize o banco:

```powershell
npm install
npm run init-db
```

3. Inicie o servidor:

```powershell
# para desenvolvimento
node index.js
# ou
npm start
```

O servidor ficará disponível em `http://localhost:4000`.

## Frontend (client)

1. Em outro terminal PowerShell, vá para a pasta do client:

```powershell
cd C:\Aprendizado\Amanda_trabalho_js\client
```

2. Instale dependências e rode o Vite:

```powershell
npm install
npm run dev
```

3. Abra `http://localhost:3000` no navegador.

## Testes rápidos via PowerShell (exemplos):

```powershell
# Registrar usuário
Invoke-RestMethod -Uri http://localhost:4000/register-user -Method Post -Body (@{name='Teste'; email='teste@example.com'; password='senha123'} | ConvertTo-Json) -ContentType 'application/json'

# Login usuário
Invoke-RestMethod -Uri http://localhost:4000/login-user -Method Post -Body (@{email='teste@example.com'; password='senha123'} | ConvertTo-Json) -ContentType 'application/json'

# Listar promoções
Invoke-RestMethod -Uri http://localhost:4000/promotions -Method Get | ConvertTo-Json
```

## Notas de segurança e próximos passos
- Esta é uma implementação demonstrativa. Para produção, implemente autenticação segura (JWT), HTTPS, validações robustas e migre do SQLite para um SGBD mais apropriado para múltiplas conexões (Postgres/MySQL).
- Adicionar testes automatizados e tratamento de erros mais robusto.
 
### Configurar JWT secret (opcional)

Por padrão o servidor usa uma chave de desenvolvimento `dev_secret_change_this`. Para produção (ou para mudar localmente) defina a variável de ambiente `JWT_SECRET` antes de iniciar o servidor.

No PowerShell:

```powershell
$env:JWT_SECRET = 'sua_chave_secreta_aqui'
node index.js
```

Ou iniciar em uma linha:

```powershell
$env:JWT_SECRET='sua_chave_secreta_aqui'; node index.js
```

