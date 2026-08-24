# SuperSign — Desafio Técnico Júnior

Aplicação simplificada de assinatura digital criada para um processo seletivo de desenvolvimento com foco em suporte e manutenção de sistemas.

> Este repositório contém um comportamento reportado como bug e uma funcionalidade ainda não implementada. Leia `DESAFIO.md` antes de começar.

## Stack

- Frontend: Next.js + React + TypeScript
- Backend: Node.js + Fastify + TypeScript
- Banco: PostgreSQL + Prisma
- Testes: Vitest
- Infra local: Docker Compose

## Pré-requisitos

- Node.js 20+
- npm
- Docker Desktop / Docker Engine com Compose

## Como executar

### 1. Banco

```bash
docker compose up -d
```

### 2. Backend

```bash
cd backend
cp .env.example .env
npm install
npm run db:generate
npm run db:migrate
npm run db:seed
npm run dev
```

API: `http://localhost:3000`

### 3. Frontend

Em outro terminal:

```bash
cd frontend
cp .env.example .env.local
npm install
npm run dev
```

Interface: `http://localhost:3001`

## Dados de exemplo

O seed cria um documento `PENDING` com dois participantes. Use os botões **Simular assinatura** na interface para reproduzir o fluxo informado no ticket.

## Testes

```bash
cd backend
npm test
```

## Endpoints existentes

- `GET /health`
- `GET /documents`
- `GET /documents/:id`
- `POST /documents`
- `POST /documents/:id/signers`
- `POST /documents/:id/send`
- `POST /documents/:id/signers/:signerId/sign`

## Observações

Não é necessário implementar autenticação, envio real de e-mails, armazenamento de arquivos ou assinatura criptográfica. O objetivo é avaliar investigação, manutenção, regras de negócio e qualidade da implementação.
