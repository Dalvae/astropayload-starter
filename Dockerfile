# Multi-stage build para Turborepo monorepo
FROM node:20-alpine AS base
WORKDIR /app
RUN corepack enable && corepack prepare pnpm@9.15.0 --activate

# ─── DEPS ───
FROM base AS deps
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
COPY apps/cms/package.json ./apps/cms/
COPY apps/web/package.json ./apps/web/
COPY packages/typescript-config/package.json ./packages/typescript-config/
COPY packages/eslint-config/package.json ./packages/eslint-config/
RUN pnpm install --frozen-lockfile

# ─── PRODUCTION ───
FROM base AS production
COPY --from=deps /app/node_modules ./node_modules
COPY packages/typescript-config ./packages/typescript-config
COPY packages/eslint-config ./packages/eslint-config
COPY apps/cms ./apps/cms
COPY apps/web ./apps/web
COPY package.json turbo.json ./

EXPOSE 3000 4321
CMD ["sh", "-c", "cd apps/cms && pnpm dev & cd apps/web && pnpm dev & wait"]