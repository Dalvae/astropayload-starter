# Astro + Payload CMS Starter

Monorepo starter template with **Astro** frontend and **Payload CMS** backend, using Turborepo, Docker, and PostgreSQL.

## Stack

- **Frontend:** Astro (SSR)
- **CMS:** Payload CMS 3.x (Next.js)
- **Database:** PostgreSQL 16
- **Monorepo:** Turborepo + pnpm workspaces
- **Containerization:** Docker Compose

## Project Structure

```
├── apps/
│   ├── cms/          # Payload CMS (Next.js)
│   └── web/          # Astro frontend
├── packages/
│   ├── eslint-config/
│   └── typescript-config/
├── docker-compose.yml
└── turbo.json
```

## Quick Start

### Prerequisites

- Node.js 20+
- pnpm 9+
- Docker (optional, for containerized DB)

### 1. Clone and Install

```bash
git clone https://github.com/Dalvae/astropayload-starter.git
cd astropayload-starter
pnpm install
```

### 2. Environment Setup

Create `.env` in the root:

```env
# Database
POSTGRES_USER=postgres
POSTGRES_PASSWORD=your_password
POSTGRES_DB=payload
DATABASE_URI=postgresql://postgres:your_password@localhost:5432/payload

# Payload
PAYLOAD_SECRET=your-super-secret-key-min-32-chars

# Astro
PUBLIC_CMS_URL=http://localhost:3000
```

### 3. Start Development

**Option A: Docker (recommended)**

```bash
# Start PostgreSQL + all services
docker compose up
```

**Option B: Local**

```bash
# Start PostgreSQL only
docker compose up postgres -d

# Run dev servers (CMS on :3000, Web on :4321)
pnpm dev
```

### 4. Access

- **Astro frontend:** http://localhost:4321
- **Payload admin:** http://localhost:3000/admin

## Commands

| Command | Description |
|---------|-------------|
| `pnpm dev` | Start all dev servers |
| `pnpm build` | Build all apps |
| `pnpm lint` | Lint all apps |
| `pnpm generate:types` | Generate Payload types |
| `docker compose up` | Start with Docker |
| `docker compose -f docker-compose.yml -f docker-compose.prod.yml up` | Production mode |

### Generators

```bash
# Create a new Payload block
cd apps/cms && pnpm turbo gen block

# Create a new Payload collection
cd apps/cms && pnpm turbo gen collection
```

## Architecture

### Data Fetching

The Astro app uses Payload's **Local API** directly (not HTTP fetch):

```typescript
// apps/web/src/lib/payload.ts
import { getPayload } from 'payload'
import config from '@repo/cms/payload.config'

const payload = await getPayload({ config })
const posts = await payload.find({ collection: 'posts' })
```

### Blocks System

1. Define blocks in `apps/cms/src/blocks/`
2. Render them in `apps/web/src/blocks/`

### Type Safety

Types are generated from Payload and shared:

```typescript
// In Astro app
import type { Page, Post } from '@repo/cms'
```

## Deployment

### Docker Production

```bash
pnpm docker:prod
```

### Manual

1. Build: `pnpm build`
2. Deploy `apps/cms` as Node.js app
3. Deploy `apps/web` as Node.js app (SSR) or static files

## License

MIT
