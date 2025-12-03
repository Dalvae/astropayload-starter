# AGENTS.md

## Project: Astro + Payload CMS Monorepo (Turborepo + Docker + PostgreSQL)

## Commands
- **Dev (Docker):** `pnpm docker:dev` or `docker compose up --build`
- **Prod (Docker):** `pnpm docker:prod` or `docker compose -f docker-compose.yml -f docker-compose.prod.yml up --build`
- **Dev (local):** `pnpm db` (PostgreSQL) + `pnpm dev` (Turborepo runs cms + web)
- **Build:** `pnpm build`
- **Lint:** `pnpm lint` | Single app: `pnpm --filter @repo/cms lint`
- **Test (Payload):** `cd payload && pnpm test` | Single: `pnpm test:int` or `pnpm test:e2e`
- **Generate types:** `pnpm generate:types`
- **Create block:** `cd apps/cms && pnpm turbo gen block`
- **Create collection:** `cd apps/cms && pnpm turbo gen collection`

## Code Style
- **Package manager:** pnpm (v9+), workspaces in `apps/*` and `packages/*`
- **Imports:** Use `@/*` alias for src paths. Import types from `@repo/cms` in web app
- **Types:** Strict TypeScript. Prefix unused vars with `_`. Avoid `any`, use `unknown`
- **Naming:** PascalCase for components/collections/blocks, camelCase for functions/variables
- **Payload blocks:** Define in `apps/cms/src/blocks/`, render in `apps/web/src/blocks/`
- **Data fetching:** Use Local API (`getPayload()`) in `apps/web/src/lib/payload.ts`, never HTTP fetch
- **Errors:** Use try/catch, log with context: `console.error('[Module] Message:', err)`
- **Env vars:** Astro uses `import.meta.env.VAR`, Payload uses `process.env.VAR`
