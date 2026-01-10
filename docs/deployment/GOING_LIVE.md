# Payload 3 & Postgres: The "Going Live" Workflow

This document outlines the professional workflow for transitioning from a local Docker development environment to a live production environment on Vercel with a managed Postgres database (like Neon, Supabase, or Vercel Postgres).

## The Core Conflict
In local development, Payload uses `db push`, which synchronizes the database schema directly with your code without creating migration files. However, production environments require **stable, version-controlled migrations** to prevent data loss and ensure consistency.

---

## 1. Local Development (The "Push" Phase)
- **Tool:** Docker + `pnpm dev`
- **Behavior:** Payload observes your `collections` and `globals` and "pushes" changes to your local Postgres container.
- **Goal:** Rapid prototyping and schema iteration.

## 2. Preparing for Production (The "Frozen" Phase)
Once your features (like `SiteConfig` or new collections) are ready, you must transition from "Push" to "Migrate".

### Step A: Generate the Initial Migration
Since your local DB is already in sync via `push`, you need to create a baseline migration that represents the current state of your schema.

```bash
# In apps/cms
pnpm payload migrate:create init_production
```
This generates a file in `apps/cms/src/migrations/`. **Commit this file to Git.**

### Step B: The Database Dump (The "Data-Only" Approach)
To avoid "Table already exists" errors in production, you should let Payload's migrations create the schema, and use the dump only for the content.

1. **Dump local DATA ONLY:**
   ```bash
   # Exclude the migrations table to avoid overwriting production sync state
   docker exec -t <container_id> pg_dump -U <user> -d <db_name> --data-only --exclude-table=_payload_migrations > data_only.sql
   ```
2. **Apply to Production:**
   Run this **AFTER** the migrations have successfully run in production.
   ```bash
   psql -h <prod_host> -U <user> -d <db_name> -f data_only.sql
   ```

---

## 3. The Deployment Workflow (The "Safe" Path)

### Step 1: Push Schema (Migration)
Run migrations against the **empty** production database. This creates all tables and the `_payload_migrations` record.
- **Vercel Build:** `pnpm turbo run migrate build --filter=@repo/cms`

### Step 2: Import Data (Optional)
Apply your `data_only.sql` to the now-existing tables.

---

## 4. Handling Sync Issues (When Migrations Fail)

If you applied a **full dump** (schema + data) before running migrations, Payload will try to create tables that already exist.

**The Fix:**
If the tables are already there and match your code, you must "fake" the migration:
1. Manually insert a record into `_payload_migrations` matching the filename in `src/migrations/`.
2. Or use the force command if available: `pnpm payload migrate:force <migration_name>`.

## 5. Summary Checklist
1. [ ] Develop locally with Docker (`db push` handles the DB).
2. [ ] Run `payload migrate:create` to capture schema changes.
3. [ ] Commit migrations to Git.
4. [ ] Configure `DATABASE_URI` in Vercel.
5. [ ] Run `payload migrate` (either via Vercel Build or manually).
6. [ ] Deploy the Web app (Astro) pointing to the CMS URL.
