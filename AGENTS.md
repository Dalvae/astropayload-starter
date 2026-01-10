# AGENTS.md

## Project: Astro + Payload CMS Monorepo (Turborepo + PostgreSQL)

## Commands
- **Dev:** `pnpm db` (PostgreSQL via Docker) + `pnpm dev` (Turborepo runs cms + web)
- **Build:** `pnpm build`
- **Lint:** `pnpm lint` | Single app: `pnpm --filter @repo/cms lint`
- **Test (Payload):** `cd apps/cms && pnpm test` | Single: `pnpm test:int` or `pnpm test:e2e`
- **Generate types:** `pnpm generate:types`
- **Create block:** `cd apps/cms && pnpm turbo gen block`
- **Create collection:** `cd apps/cms && pnpm turbo gen collection`

> **Nota:** Docker para las apps está deshabilitado/inestable. Usar Turborepo directamente.

## Code Style
- **Package manager:** pnpm (v9+), workspaces in `apps/*` and `packages/*`
- **Imports:** Use `@/*` alias for src paths. Import types from `@repo/cms` in web app
- **Types:** Strict TypeScript. Prefix unused vars with `_`. Avoid `any`, use `unknown`
- **Naming:** PascalCase for components/collections/blocks, camelCase for functions/variables
- **Payload blocks:** Define in `apps/cms/src/blocks/`, render in `apps/web/src/blocks/`
- **Data fetching:** Use Local API (`getPayload()`) in `apps/web/src/lib/payload.ts`, never HTTP fetch
- **Errors:** Use try/catch, log with context: `console.error('[Module] Message:', err)`
- **Env vars:** Astro uses `import.meta.env.VAR`, Payload uses `process.env.VAR`
- **Fonts & Performance:** NEVER use Google Fonts URLs (LCP impact). For custom fonts, install via pnpm/npm (e.g. `@fontsource/*`) or download to `apps/web/src/assets/fonts/` to ensure they are bundled and served locally for maximum speed.
