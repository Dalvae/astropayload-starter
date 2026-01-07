/**
 * SEO helpers (server-safe).
 *
 * Goals:
 * - Keep canonical/OG URLs consistent across the app.
 * - Prevent accidental indexing of non-production environments.
 * - Avoid duplicating env logic across layouts/endpoints.
 */

/**
 * Best-effort site URL.
 *
 * Prefer Astro's config `site` when present via `Astro.site` in templates,
 * but in code (endpoints/utilities) we rely on env.
 */
export function getSiteUrl(): string {
  // Prefer runtime env (node adapter), then Vite env, then production default.
  const fromProcess = process.env.SITE
  const fromVite = import.meta.env.SITE
  return (fromProcess || fromVite || 'https://your-domain.com').replace(/\/+$/, '')
}

/**
 * Payload base URL used to resolve media URLs coming from Payload.
 */
export function getPayloadUrl(): string {
  const fromProcess = process.env.PAYLOAD_URL
  const fromVite = import.meta.env.PAYLOAD_URL
  return (fromProcess || fromVite || 'http://localhost:3000').replace(/\/+$/, '')
}

/**
 * Decide whether a given site URL should be indexable by search engines.
 *
 * Default behavior:
 * - All pages are noindex by default
 *
 * You can override explicitly by setting `ROBOTS_POLICY` (server env) or
 * `PUBLIC_ROBOTS_POLICY` (vite/astro env).
 */
export function getRobotsPolicy(siteUrl = getSiteUrl()): string {
  // Explicit override wins.
  const explicit = process.env.ROBOTS_POLICY || import.meta.env.PUBLIC_ROBOTS_POLICY
  if (explicit) return explicit

  // All pages are noindex by default.
  return 'noindex,nofollow'
}

export function isIndexableSite(siteUrl = getSiteUrl()): boolean {
  return getRobotsPolicy(siteUrl).includes('index')
}