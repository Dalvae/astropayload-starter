# Astro + Payload CMS + Docker Starter (Turborepo)

Monorepo con Turborepo. Astro consume Payload via **HTTP REST API**.

```
┌─────────────────────────────────────────┐
│  Desarrollo (pnpm dev)                  │
│                                         │
│  Turborepo (procesos separados)         │
│  ┌─────────────┐    HTTP    ┌─────────┐│
│  │ Astro :4321 │ ────────── │ Payload ││
│  │ (Vite)      │    API     │ :3000   ││
│  └─────────────┘            └────┬────┘│
│                                  │      │
│                                  ▼      │
│                          ┌───────────┐  │
│                          │ PostgreSQL│  │
│                          │ :5432     │  │
│                          │ (Docker)  │  │
│                          └───────────┘  │
└─────────────────────────────────────────┘
```

> **Nota**: Local API de Payload solo funciona cuando Astro y Payload 
> corren en el mismo proceso Node.js. Turborepo los corre separados,
> por eso usamos HTTP REST API.

---

## 1. Estructura del Proyecto

```
payload-astro-starter/
├── apps/
│   ├── web/                          # Astro frontend
│   │   ├── src/
│   │   │   ├── lib/
│   │   │   │   └── payload.ts        # Local API client (sin HTTP)
│   │   │   ├── blocks/               # Componentes Astro para blocks
│   │   │   │   ├── Text/
│   │   │   │   │   └── index.astro
│   │   │   │   ├── Image/
│   │   │   │   │   └── index.astro
│   │   │   │   └── index.ts
│   │   │   ├── components/
│   │   │   │   ├── PageBlocks.astro  # Dynamic block renderer
│   │   │   │   ├── Header.astro
│   │   │   │   └── Footer.astro
│   │   │   ├── layouts/
│   │   │   │   └── Layout.astro
│   │   │   └── pages/
│   │   │       ├── index.astro
│   │   │       └── [...slug].astro
│   │   ├── astro.config.mjs
│   │   ├── package.json
│   │   └── tsconfig.json
│   │
│   └── cms/                          # Payload CMS
│       ├── src/
│       │   ├── blocks/
│       │   │   ├── Text.ts
│       │   │   ├── Image.ts
│       │   │   └── index.ts
│       │   ├── fields/
│       │   │   ├── slug.ts
│       │   │   ├── blockFields.ts
│       │   │   └── link.ts
│       │   ├── collections/
│       │   │   ├── Users.ts
│       │   │   ├── Media.ts
│       │   │   ├── Pages.ts
│       │   │   └── Posts.ts
│       │   ├── globals/
│       │   │   ├── Header.ts
│       │   │   └── Footer.ts
│       │   ├── index.ts              # Exports tipos + config
│       │   ├── payload.config.ts
│       │   └── payload-types.ts
│       ├── turbo/
│       │   └── generators/
│       │       ├── config.ts
│       │       └── templates/
│       │           ├── block.hbs
│       │           └── collection.hbs
│       ├── package.json
│       └── tsconfig.json
│
├── packages/
│   ├── ui/
│   │   └── ...
│   ├── eslint-config/
│   │   └── ...
│   └── typescript-config/
│       └── ...
│
├── Dockerfile                        # Un solo Dockerfile para todo
├── docker-compose.yml                # Dev: app + postgres
├── docker-compose.prod.yml           # Prod override
├── turbo.json
├── pnpm-workspace.yaml
├── package.json
├── .env
└── .env.production
```

---

## 2. Configuración Turborepo

### turbo.json (raíz)

```json
{
  "$schema": "https://turbo.build/schema.json",
  "ui": "tui",
  "tasks": {
    "build": {
      "dependsOn": ["^build"],
      "inputs": ["$TURBO_DEFAULT$", ".env*"],
      "outputs": [".next/**", "!.next/cache/**", "dist/**"]
    },
    "dev": {
      "cache": false,
      "persistent": true
    },
    "lint": {
      "dependsOn": ["^lint"]
    },
    "generate:types": {
      "cache": false
    }
  }
}
```

### pnpm-workspace.yaml

```yaml
packages:
  - "apps/*"
  - "packages/*"
```

### package.json (raíz)

```json
{
  "name": "astro-payload-starter",
  "private": true,
  "scripts": {
    "dev": "turbo dev",
    "build": "turbo build",
    "lint": "turbo lint",
    "generate:types": "turbo generate:types",
    "docker:dev": "docker compose up --build",
    "docker:prod": "docker compose -f docker-compose.yml -f docker-compose.prod.yml up --build"
  },
  "devDependencies": {
    "turbo": "^2.5.0"
  },
  "packageManager": "pnpm@9.15.0",
  "engines": {
    "node": ">=20"
  }
}
```

---

## 3. Package: @repo/cms

### apps/cms/package.json

```json
{
  "name": "@repo/cms",
  "version": "1.0.0",
  "type": "module",
  "exports": {
    ".": "./src/index.ts"
  },
  "scripts": {
    "dev": "cross-env NODE_OPTIONS=--no-deprecation next dev --port 3000",
    "build": "cross-env NODE_OPTIONS=\"--no-deprecation --max-old-space-size=8000\" next build",
    "start": "cross-env NODE_OPTIONS=--no-deprecation next start",
    "generate:types": "payload generate:types"
  },
  "dependencies": {
    "@payloadcms/db-postgres": "3.65.0",
    "@payloadcms/next": "3.65.0",
    "@payloadcms/richtext-lexical": "3.65.0",
    "@payloadcms/plugin-seo": "3.65.0",
    "@payloadcms/ui": "3.65.0",
    "cross-env": "^7.0.3",
    "graphql": "^16.8.1",
    "next": "15.4.7",
    "payload": "3.65.0",
    "react": "19.1.0",
    "react-dom": "19.1.0",
    "sharp": "0.34.2"
  },
  "devDependencies": {
    "@repo/typescript-config": "workspace:*",
    "@turbo/gen": "^2.5.0",
    "@types/node": "^22.5.4",
    "@types/react": "19.1.8",
    "typescript": "5.7.3"
  }
}
```

### apps/cms/src/index.ts

```typescript
// Re-export types para que @repo/web los consuma
export * from './payload-types'
export type { PaginatedDocs } from 'payload'
```

### apps/cms/src/blocks/Text.ts

```typescript
import type { Block } from 'payload'
import { lexicalHTML } from '@payloadcms/richtext-lexical'
import { blockFields } from '../fields/blockFields'

export const Text: Block = {
  slug: 'text',
  interfaceName: 'TextBlock',
  fields: [
    blockFields({
      name: 'textFields',
      fields: [
        {
          name: 'text',
          type: 'richText',
        },
        lexicalHTML('text', { name: 'text_html' }),
      ],
    }),
  ],
}
```

### apps/cms/src/blocks/Image.ts

```typescript
import type { Block } from 'payload'
import { blockFields } from '../fields/blockFields'

export const Image: Block = {
  slug: 'image',
  interfaceName: 'ImageBlock',
  fields: [
    blockFields({
      name: 'imageFields',
      fields: [
        {
          name: 'image',
          type: 'upload',
          relationTo: 'media',
          required: true,
        },
        {
          name: 'caption',
          type: 'text',
        },
      ],
    }),
  ],
}
```

### apps/cms/src/blocks/index.ts

```typescript
export { Text } from './Text'
export { Image } from './Image'
```

### apps/cms/src/fields/slug.ts

```typescript
import type { Field } from 'payload'

const formatSlug = (val: string): string =>
  val
    .toLowerCase()
    .replace(/ /g, '-')
    .replace(/[^\w-]+/g, '')

export const slugField = (fieldToUse = 'title'): Field => ({
  name: 'slug',
  type: 'text',
  required: true,
  unique: true,
  admin: {
    position: 'sidebar',
  },
  hooks: {
    beforeValidate: [
      ({ value, data }) => {
        if (typeof value === 'string' && value.length > 0) {
          return formatSlug(value)
        }
        const fallback = data?.[fieldToUse]
        if (typeof fallback === 'string' && fallback.length > 0) {
          return formatSlug(fallback)
        }
        return value
      },
    ],
  },
})
```

### apps/cms/src/fields/blockFields.ts

```typescript
import type { Field, GroupField } from 'payload'

type BlockFieldsArgs = {
  name: string
  fields: Field[]
  interfaceName?: string
}

export const blockFields = ({
  name,
  fields,
  interfaceName,
}: BlockFieldsArgs): GroupField => ({
  name,
  type: 'group',
  interfaceName,
  admin: {
    hideGutter: true,
  },
  fields,
})
```

### apps/cms/src/collections/Pages.ts

```typescript
import type { CollectionConfig } from 'payload'
import { slugField } from '../fields/slug'
import { Text, Image } from '../blocks'

export const Pages: CollectionConfig = {
  slug: 'pages',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'slug', 'updatedAt'],
  },
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      name: 'layout',
      type: 'blocks',
      blocks: [Text, Image],
    },
    slugField(),
  ],
}
```

### apps/cms/src/payload.config.ts

```typescript
import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor, HTMLConverterFeature } from '@payloadcms/richtext-lexical'
import { seoPlugin } from '@payloadcms/plugin-seo'
import path from 'path'
import { buildConfig } from 'payload'
import { fileURLToPath } from 'url'
import sharp from 'sharp'

import { Users } from './collections/Users'
import { Media } from './collections/Media'
import { Pages } from './collections/Pages'
import { Posts } from './collections/Posts'
import { Header } from './globals/Header'
import { Footer } from './globals/Footer'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
  },

  collections: [Users, Media, Pages, Posts],
  globals: [Header, Footer],

  editor: lexicalEditor({
    features: ({ defaultFeatures }) => [
      ...defaultFeatures,
      HTMLConverterFeature({}),
    ],
  }),

  plugins: [
    seoPlugin({
      collections: ['pages', 'posts'],
      uploadsCollection: 'media',
      generateTitle: ({ doc }: any) => doc?.title,
    }),
  ],

  secret: process.env.PAYLOAD_SECRET || '',

  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },

  db: postgresAdapter({
    pool: {
      connectionString: process.env.DATABASE_URI || '',
    },
  }),

  sharp,
})
```

---

## 4. Turborepo Generators

### apps/cms/turbo/generators/config.ts

```typescript
import type { PlopTypes } from '@turbo/gen'

export default function generator(plop: PlopTypes.NodePlopAPI): void {
  // Generator: Block
  plop.setGenerator('block', {
    description: 'Create a new Payload block',
    prompts: [
      {
        type: 'input',
        name: 'name',
        message: 'Block name (PascalCase):',
      },
    ],
    actions: [
      {
        type: 'add',
        path: 'src/blocks/{{pascalCase name}}.ts',
        templateFile: 'templates/block.hbs',
      },
      {
        type: 'append',
        path: 'src/blocks/index.ts',
        template: "export { {{pascalCase name}} } from './{{pascalCase name}}'",
      },
    ],
  })

  // Generator: Collection
  plop.setGenerator('collection', {
    description: 'Create a new Payload collection',
    prompts: [
      {
        type: 'input',
        name: 'name',
        message: 'Collection name (PascalCase):',
      },
      {
        type: 'confirm',
        name: 'hasSlug',
        message: 'Add slug field?',
        default: true,
      },
    ],
    actions: [
      {
        type: 'add',
        path: 'src/collections/{{pascalCase name}}.ts',
        templateFile: 'templates/collection.hbs',
      },
    ],
  })
}
```

### apps/cms/turbo/generators/templates/block.hbs

```handlebars
import type { Block } from 'payload'
import { blockFields } from '../fields/blockFields'

export const {{pascalCase name}}: Block = {
  slug: '{{camelCase name}}',
  interfaceName: '{{pascalCase name}}Block',
  fields: [
    blockFields({
      name: '{{camelCase name}}Fields',
      fields: [
        {
          name: 'content',
          type: 'text',
        },
      ],
    }),
  ],
}
```

### apps/cms/turbo/generators/templates/collection.hbs

```handlebars
import type { CollectionConfig } from 'payload'
{{#if hasSlug}}
import { slugField } from '../fields/slug'
{{/if}}

export const {{pascalCase name}}: CollectionConfig = {
  slug: '{{camelCase name}}',
  admin: {
    useAsTitle: 'title',
  },
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {{#if hasSlug}}
    slugField(),
    {{/if}}
  ],
}
```

**Uso:**
```bash
cd apps/cms && pnpm turbo gen block
cd apps/cms && pnpm turbo gen collection
```

---

## 5. Package: @repo/web (Astro) - HTTP API

> **Nota**: Turborepo corre Payload y Astro como **procesos separados**.
> La Local API de Payload solo funciona cuando ambos corren en el mismo proceso Node.js.
> Por eso usamos **HTTP REST API** para comunicación entre ellos.

### apps/web/package.json

```json
{
  "name": "@repo/web",
  "type": "module",
  "version": "1.0.0",
  "scripts": {
    "dev": "astro dev --port 4321 --host",
    "build": "astro build",
    "start": "node ./dist/server/entry.mjs",
    "preview": "astro preview"
  },
  "dependencies": {
    "@astrojs/node": "^9.0.0",
    "@tailwindcss/vite": "^4.1.17",
    "astro": "^5.16.3",
    "tailwindcss": "^4.1.17"
  },
  "devDependencies": {
    "@repo/cms": "workspace:*",
    "@repo/typescript-config": "workspace:*",
    "typescript": "5.7.3"
  }
}
```

### apps/web/astro.config.mjs

```javascript
import { defineConfig } from 'astro/config'
import node from '@astrojs/node'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  output: 'static',  // SSG - páginas estáticas

  adapter: node({
    mode: 'standalone',
  }),

  vite: {
    plugins: [tailwindcss()],
  },
})
```

### apps/web/src/lib/payload.ts (HTTP API)

```typescript
import type { Page, Post, Header, Footer } from '@repo/cms'

/**
 * Payload API Client (HTTP)
 * 
 * Usa HTTP REST API porque Turborepo corre Payload y Astro como procesos separados.
 */

const PAYLOAD_URL = process.env.PAYLOAD_URL || 'http://localhost:3000'

interface PaginatedDocs<T> {
  docs: T[]
  totalDocs: number
  limit: number
  totalPages: number
  page: number
  hasNextPage: boolean
  hasPrevPage: boolean
}

async function api<T>(endpoint: string): Promise<T> {
  const url = `${PAYLOAD_URL}/api${endpoint}`
  const res = await fetch(url)
  
  if (!res.ok) {
    throw new Error(`[Payload API] ${res.status}: ${url}`)
  }
  
  return res.json()
}

// ─── PAGES ───
export async function getPages(): Promise<PaginatedDocs<Page>> {
  return api('/pages?limit=100&depth=2')
}

export async function getPageBySlug(slug: string): Promise<Page | null> {
  const result = await api<PaginatedDocs<Page>>(
    `/pages?where[slug][equals]=${encodeURIComponent(slug)}&limit=1&depth=2`
  )
  return result.docs[0] ?? null
}

// ─── POSTS ───
export async function getPosts(): Promise<PaginatedDocs<Post>> {
  return api('/posts?limit=100&depth=2&sort=-publishedAt')
}

export async function getPostBySlug(slug: string): Promise<Post | null> {
  const result = await api<PaginatedDocs<Post>>(
    `/posts?where[slug][equals]=${encodeURIComponent(slug)}&limit=1&depth=2`
  )
  return result.docs[0] ?? null
}

// ─── GLOBALS ───
export async function getHeader(): Promise<Header | null> {
  try {
    return await api('/globals/header?depth=2')
  } catch (error) {
    console.error('[Payload] Header fetch failed:', error)
    return null
  }
}

export async function getFooter(): Promise<Footer | null> {
  try {
    return await api('/globals/footer?depth=2')
  } catch (error) {
    console.error('[Payload] Footer fetch failed:', error)
    return null
  }
}
```

### apps/cms/src/index.ts

```typescript
// Re-export types para que @repo/web los consuma
export * from './payload-types'
export type { PaginatedDocs } from 'payload'
```

### apps/web/src/blocks/Text/index.astro

```astro
---
import type { TextBlock } from '@repo/cms'

interface Props extends TextBlock {}

const { textFields } = Astro.props
const { text_html } = textFields ?? {}
---

<div class="prose max-w-none">
  {text_html && <Fragment set:html={text_html} />}
</div>
```

### apps/web/src/blocks/Image/index.astro

```astro
---
import type { ImageBlock, Media } from '@repo/cms'

interface Props extends ImageBlock {}

const { imageFields } = Astro.props
const image = imageFields?.image as Media | undefined
const caption = imageFields?.caption

// Las imágenes están en el filesystem local, no necesitamos URL externa
const imageUrl = image?.url ?? ''
---

{image && (
  <figure>
    <img
      src={imageUrl}
      alt={image.alt || ''}
      width={image.width ?? undefined}
      height={image.height ?? undefined}
    />
    {caption && <figcaption>{caption}</figcaption>}
  </figure>
)}
```

### apps/web/src/blocks/index.ts

```typescript
export { default as Text } from './Text/index.astro'
export { default as Image } from './Image/index.astro'
```

### apps/web/src/components/PageBlocks.astro

```astro
---
import Text from '@/blocks/Text/index.astro'
import Image from '@/blocks/Image/index.astro'

interface Props {
  blocks: any[]
}

const blockComponents: Record<string, any> = {
  text: Text,
  image: Image,
}

const { blocks = [] } = Astro.props
---

<Fragment>
  {blocks.map((block) => {
    const { blockType, id } = block
    const Block = blockComponents[blockType]

    if (!Block) {
      console.warn(`Unknown block type: ${blockType}`)
      return null
    }

    return <Block {...block} key={id} />
  })}
</Fragment>
```

### apps/web/src/pages/[...slug].astro

```astro
---
import Layout from '@/layouts/Layout.astro'
import PageBlocks from '@/components/PageBlocks.astro'
import { getPages, getPageBySlug } from '@/lib/payload'

export async function getStaticPaths() {
  const { docs: pages } = await getPages()

  return pages.map((page) => ({
    params: { slug: page.slug },
  }))
}

const { slug } = Astro.params
const page = await getPageBySlug(slug as string)

if (!page) {
  return Astro.redirect('/404')
}
---

<Layout title={page.title}>
  <h1>{page.title}</h1>
  <PageBlocks blocks={page.layout ?? []} />
</Layout>
```

---

## 6. Docker Configuration

### Desarrollo: Solo PostgreSQL en Docker

En desarrollo, solo necesitas Docker para la base de datos.
Turborepo corre localmente con hot-reload nativo (más rápido).

```
┌─────────────────────────────────────────┐
│  Tu máquina local                       │
│                                         │
│  $ pnpm dev (Turborepo)                 │
│  ├── @repo/cms → localhost:3000         │
│  └── @repo/web → localhost:4321         │
│         │                               │
│         │ Local API                     │
│         ▼                               │
│  ┌─────────────────────────────────┐   │
│  │  Docker: postgres:5432           │   │
│  └─────────────────────────────────┘   │
└─────────────────────────────────────────┘
```

### docker-compose.yml (Solo DB para desarrollo)

```yaml
services:
  postgres:
    image: postgres:16-alpine
    container_name: starter_postgres
    restart: unless-stopped
    ports:
      - "5432:5432"
    environment:
      POSTGRES_USER: ${POSTGRES_USER:-payload}
      POSTGRES_PASSWORD: ${POSTGRES_PASSWORD:-payload123}
      POSTGRES_DB: ${POSTGRES_DB:-payload}
    volumes:
      - postgres_data:/var/lib/postgresql/data
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U ${POSTGRES_USER:-payload}"]
      interval: 5s
      timeout: 3s
      retries: 5

volumes:
  postgres_data:
```

---

### Producción: Todo en Docker

Para deploy en VPS, todo corre en containers.

### docker-compose.prod.yml (Producción completa)

```yaml
services:
  postgres:
    image: postgres:16-alpine
    container_name: starter_postgres
    restart: unless-stopped
    ports:
      - "5432:5432"
    environment:
      POSTGRES_USER: ${POSTGRES_USER}
      POSTGRES_PASSWORD: ${POSTGRES_PASSWORD}
      POSTGRES_DB: ${POSTGRES_DB}
    volumes:
      - postgres_data:/var/lib/postgresql/data
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U ${POSTGRES_USER}"]
      interval: 5s
      timeout: 3s
      retries: 5
    networks:
      - app_network

  app:
    build:
      context: .
      target: production
    container_name: starter_app
    restart: unless-stopped
    ports:
      - "3000:3000"   # Payload Admin
      - "4321:4321"   # Astro
    environment:
      DATABASE_URI: postgresql://${POSTGRES_USER}:${POSTGRES_PASSWORD}@postgres:5432/${POSTGRES_DB}
      PAYLOAD_SECRET: ${PAYLOAD_SECRET}
      NODE_ENV: production
    volumes:
      - cms_uploads:/app/apps/cms/uploads
    depends_on:
      postgres:
        condition: service_healthy
    networks:
      - app_network

volumes:
  postgres_data:
  cms_uploads:

networks:
  app_network:
    driver: bridge
```

### Dockerfile (raíz - solo para producción)

```dockerfile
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
COPY packages/ui/package.json ./packages/ui/
RUN pnpm install --frozen-lockfile

# ─── BUILD ───
FROM base AS builder
COPY --from=deps /app/node_modules ./node_modules
COPY --from=deps /app/apps/cms/node_modules ./apps/cms/node_modules
COPY --from=deps /app/apps/web/node_modules ./apps/web/node_modules
COPY . .
RUN pnpm build

# ─── PRODUCTION ───
FROM base AS production
WORKDIR /app

# Copiar builds
COPY --from=builder /app/apps/cms/.next ./apps/cms/.next
COPY --from=builder /app/apps/cms/package.json ./apps/cms/
COPY --from=builder /app/apps/cms/next.config.mjs ./apps/cms/
COPY --from=builder /app/apps/web/dist ./apps/web/dist
COPY --from=builder /app/apps/web/package.json ./apps/web/

# Copiar node_modules
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/apps/cms/node_modules ./apps/cms/node_modules
COPY --from=builder /app/apps/web/node_modules ./apps/web/node_modules

# Copiar configs
COPY --from=builder /app/package.json ./
COPY --from=builder /app/turbo.json ./
COPY --from=builder /app/pnpm-workspace.yaml ./

EXPOSE 3000 4321
CMD ["pnpm", "start"]
```

### package.json (raíz)

```json
{
  "name": "astro-payload-starter",
  "private": true,
  "scripts": {
    "dev": "turbo dev",
    "build": "turbo build",
    "start": "turbo start",
    "lint": "turbo lint",
    "generate:types": "turbo generate:types",
    "db": "docker compose up -d",
    "db:stop": "docker compose down",
    "docker:prod": "docker compose -f docker-compose.prod.yml up --build -d"
  },
  "devDependencies": {
    "turbo": "^2.5.0"
  },
  "packageManager": "pnpm@9.15.0",
  "engines": {
    "node": ">=20"
  }
}
```

### turbo.json

```json
{
  "$schema": "https://turbo.build/schema.json",
  "ui": "tui",
  "tasks": {
    "build": {
      "dependsOn": ["^build"],
      "inputs": ["$TURBO_DEFAULT$", ".env*"],
      "outputs": [".next/**", "!.next/cache/**", "dist/**"]
    },
    "dev": {
      "cache": false,
      "persistent": true
    },
    "start": {
      "dependsOn": ["build"],
      "persistent": true
    },
    "lint": {
      "dependsOn": ["^lint"]
    },
    "generate:types": {
      "cache": false
    }
  }
}
```

### apps/cms/package.json

```json
{
  "name": "@repo/cms",
  "scripts": {
    "dev": "next dev --port 3000",
    "build": "next build",
    "start": "next start --port 3000",
    "generate:types": "payload generate:types"
  }
}
```

### apps/web/package.json

```json
{
  "name": "@repo/web",
  "scripts": {
    "dev": "astro dev --port 4321 --host",
    "build": "astro build",
    "start": "node ./dist/server/entry.mjs",
    "preview": "astro preview"
  }
}
```

---

## 7. Variables de Entorno

### .env (desarrollo)

```ini
# PostgreSQL
POSTGRES_USER=payload
POSTGRES_PASSWORD=payload123
POSTGRES_DB=payload

# Payload
PAYLOAD_SECRET=dev-secret-change-in-production
DATABASE_URI=postgresql://payload:payload123@postgres:5432/payload
```

### .env.production

```ini
# PostgreSQL
POSTGRES_USER=payload
POSTGRES_PASSWORD=CHANGE_ME_STRONG_PASSWORD
POSTGRES_DB=payload

# Payload
PAYLOAD_SECRET=CHANGE_ME_64_CHAR_RANDOM_SECRET
DATABASE_URI=postgresql://payload:CHANGE_ME@postgres:5432/payload
```

---

## 8. Comandos

```bash
# ─── DESARROLLO ───
pnpm install                # Instalar dependencias
pnpm db                     # Levantar solo PostgreSQL (docker)
pnpm dev                    # Turborepo ejecuta cms + web localmente

# ─── PRODUCCIÓN ───
pnpm docker:prod            # Build y deploy todo en containers

# ─── UTILIDADES ───
pnpm generate:types         # Generar tipos de Payload
pnpm build                  # Build local (sin docker)
pnpm db:stop                # Parar PostgreSQL

# ─── GENERATORS ───
cd apps/cms && pnpm turbo gen block       # Crear nuevo block
cd apps/cms && pnpm turbo gen collection  # Crear nueva collection
```

---

## 9. Flujo de Trabajo

### Desarrollo (local + Docker solo para DB)
```bash
# 1. Levantar PostgreSQL
pnpm db

# 2. Correr Turborepo (hot-reload nativo)
pnpm dev

# Abre:
# - http://localhost:3000/admin  → Payload CMS
# - http://localhost:4321        → Astro

# Hot-reload instantáneo:
# - Editar apps/cms/src/* → Payload recarga
# - Editar apps/web/src/* → Astro recarga
```

### Producción (todo en Docker)
```bash
# En el VPS
pnpm docker:prod

# Un solo container 'app' ejecuta:
# - Payload (Next.js) en puerto 3000
# - Astro (páginas estáticas) en puerto 4321
```

### Rebuild en Producción
```bash
# Cuando publicas contenido nuevo en Payload:
docker exec starter_app pnpm --filter @repo/web build
```

---

## 10. Resumen de Arquitectura

| Aspecto | Desarrollo | Producción |
|---------|------------|------------|
| PostgreSQL | Docker | Docker |
| Payload + Astro | Local (pnpm dev) | Docker |
| Data fetching | Local API | Local API |
| HTTP entre servicios | No | No |
| Hot-reload | Nativo (rápido) | N/A |

---

## 11. Próximos Pasos

- [x] ~~Configurar packages/ui con componentes compartidos~~ (eliminado - no necesario)
- [ ] Añadir Posts collection con blocks
- [ ] Implementar globals (Header/Footer)
- [x] Preview mode para drafts
- [ ] Health check endpoints
- [ ] CI/CD con GitHub Actions
- [ ] Nginx reverse proxy para producción
- [ ] Script de rebuild automático (cron o webhook)

---

## 12. Preview Mode (Drafts)

El proyecto soporta preview de contenido no publicado (drafts).

### Configuración

1. **Collections con drafts habilitados:**
   - `Pages` y `Posts` tienen `versions.drafts` habilitado
   - Campo `_status` automático: `draft` | `published`

2. **Variables de entorno requeridas:**
   ```ini
   # En .env
   PREVIEW_SECRET=tu-secret-seguro
   ASTRO_URL=http://localhost:4321
   ```

3. **Astro en modo hybrid:**
   - Páginas normales: SSG (prerendered)
   - Páginas de preview: SSR (server-rendered)

### Flujo de Preview

1. Editor crea/edita contenido en Payload Admin
2. Hace clic en "Preview" button en el admin
3. Payload genera URL: `/preview/pages/{slug}?secret={PREVIEW_SECRET}`
4. Astro renderiza el draft en tiempo real (SSR)
5. Banner amarillo indica que es preview

### Archivos clave

```
apps/cms/src/collections/
├── Pages.ts          # preview() function + versions.drafts
├── Posts.ts          # preview() function + categories, publishedAt
└── Categories.ts     # taxonomy for posts

apps/web/src/
├── lib/payload.ts    # getPagePreview(), getPostPreview()
└── pages/preview/
    ├── pages/[slug].astro
    └── posts/[slug].astro
```

### API

```typescript
// Publicado (SSG)
getPages()           // Solo _status=published
getPageBySlug(slug)  // Solo _status=published

// Preview (SSR)
getPagePreview(slug) // Incluye drafts (draft=true)
getPostPreview(slug) // Incluye drafts (draft=true)
```

---

## Vercel Deployment

### Setup
- Web app uses `@astrojs/vercel` adapter with `output: 'static'` for SSG.
- CMS runs separately on Vercel with auto-migration on build (`payload migrate --force`).
- Use separate Vercel projects: one for CMS (`your-cms.vercel.app`), one for web (`your-web.vercel.app`).

### DNS & Domains
- Register domain with provider (e.g., WPX).
- Set DNS in Cloudflare: CNAME/A records pointing to Vercel.
- Add custom domains in Vercel projects.
- Redirect www to non-www: in Vercel, add www domain and set as redirect (301).

### Environment Variables
- CMS: `DATABASE_URI`, `PAYLOAD_SECRET`, `S3_BUCKET`, `S3_ACCESS_KEY_ID`, `S3_SECRET_ACCESS_KEY`, `S3_REGION` (for media storage on S3).
- Web: `PAYLOAD_URL` (CMS API URL), `SITE` (canonical URL).

### Migration Workflow
- Develop locally with Docker DB.
- Create migrations: `cd apps/cms && pnpm payload migrate:create`.
- Commit migrations to repo.
- On deploy, `vercel.json` runs migrations before build.

### Media Storage
- Uses S3 for production media uploads (configured in payload.config.ts).
- Set up S3 bucket and IAM user with access keys.
- Local dev uses local storage.

### Build & Deploy
- CMS: Deploys with migrations.
- Web: Static build, no serverless functions unless API routes.
- Use Turborepo for monorepo deploys in Vercel.
