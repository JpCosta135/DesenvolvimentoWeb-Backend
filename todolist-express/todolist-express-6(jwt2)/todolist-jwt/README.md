# todolist-jwt

API de tarefas com **Node.js + Express 5 + Prisma 7 + MySQL**.
Projeto base para a aula de autenticação com **JWT** (T242 - Desenvolvimento Plataformas Web).

## Requisitos

- Node.js **22.18 ou superior** (o cliente gerado pelo Prisma é importado como `.ts`)
- MySQL (ou MariaDB) em execução

## Como executar

```bash
# 1. Instalar as dependências
npm install

# 2. Criar o .env a partir do exemplo e ajustar usuário/senha do banco
cp .env.example .env

# 3. Aplicar as migrations (cria o banco, se não existir, e as tabelas)
npx prisma migrate deploy

# 4. Gerar o cliente do Prisma
npx prisma generate

# 5. Popular o banco com dados de teste
npx prisma db seed

# 6. Iniciar a API (reinicia sozinha ao salvar arquivos)
npm run dev
```

## Dados de teste (seed)

| Nome  | E-mail          | Senha  |
|-------|-----------------|--------|
| Ana   | ana@email.com   | 123456 |
| Bruno | bruno@email.com | 123456 |

As senhas são armazenadas no banco como hash (bcrypt).

## Endpoints

| Método | Rota     | Corpo                                 | Descrição                    |
|--------|----------|---------------------------------------|------------------------------|
| GET    | /tasks   | —                                     | Lista todas as tarefas       |
| POST   | /tasks   | `{ "name": "Estudar", "userId": 1 }`  | Cria uma tarefa para o usuário |

## Problema que a aula vai resolver

- `GET /tasks` mostra as tarefas de **todos** os usuários.
- `POST /tasks` aceita qualquer `userId` no corpo: qualquer pessoa cria tarefas em nome de outra.

Na aula serão implementados:

1. `POST /auth/login` — valida e-mail e senha e devolve um token JWT;
2. um middleware que exige o token no cabeçalho `Authorization: Bearer <token>`;
3. o uso do usuário do token (`req.user`) nas rotas de tarefas, no lugar do `userId` do corpo.

## Estrutura

```
prisma/
  schema.prisma        # models User e Task
  migrations/          # migration inicial (tabelas User e Task)
  seed.js              # usuários e tarefas de teste
src/
  lib/prisma.js        # instância única do Prisma Client
  controllers/taskController.js
  routes/taskRoutes.js
  server.js
prisma.config.ts       # configuração da CLI do Prisma
.env.example
```
