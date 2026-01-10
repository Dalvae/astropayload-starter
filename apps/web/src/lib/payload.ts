import type { Page, Post, Header, Footer, SiteConfig } from '@repo/cms'

/**
 * Payload API Client
 * 
 * Usa HTTP REST API porque Turborepo corre Payload y Astro como procesos separados.
 * Local API solo funciona cuando ambos corren en el mismo proceso Node.js.
 */

const PAYLOAD_URL = process.env.PAYLOAD_URL || 'http://localhost:3000'
const PREVIEW_SECRET = process.env.PREVIEW_SECRET || 'preview-secret'

interface PaginatedDocs<T> {
  docs: T[]
  totalDocs: number
  limit: number
  totalPages: number
  page: number
  hasNextPage: boolean
  hasPrevPage: boolean
}

interface ApiOptions {
  draft?: boolean
}

async function api<T>(endpoint: string, options: ApiOptions = {}): Promise<T> {
  const url = `${PAYLOAD_URL}/api${endpoint}`
  const headers: HeadersInit = {}
  
  // Para drafts, usar draft=true query param
  const separator = endpoint.includes('?') ? '&' : '?'
  const finalUrl = options.draft ? `${url}${separator}draft=true` : url
  
  const res = await fetch(finalUrl, { headers })
  
  if (!res.ok) {
    throw new Error(`[Payload API] ${res.status}: ${finalUrl}`)
  }
  
  return res.json()
}

// ─── PAGES ───
export async function getPages(): Promise<PaginatedDocs<Page>> {
  return api('/pages?limit=100&depth=2&where[_status][equals]=published')
}

export async function getPageBySlug(slug: string): Promise<Page | null> {
  const result = await api<PaginatedDocs<Page>>(
    `/pages?where[slug][equals]=${encodeURIComponent(slug)}&where[_status][equals]=published&limit=1&depth=2`
  )
  return result.docs[0] ?? null
}

// ─── POSTS ───
export async function getPosts(): Promise<PaginatedDocs<Post>> {
  return api('/posts?limit=100&depth=2&sort=-createdAt&where[_status][equals]=published')
}

export async function getPostBySlug(slug: string): Promise<Post | null> {
  const result = await api<PaginatedDocs<Post>>(
    `/posts?where[slug][equals]=${encodeURIComponent(slug)}&where[_status][equals]=published&limit=1&depth=2`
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

export async function getSiteConfig(): Promise<SiteConfig | null> {
  try {
    return await api('/globals/site-config?depth=2')
  } catch (error) {
    console.error('[Payload] SiteConfig fetch failed:', error)
    return null
  }
}

// ─── PREVIEW (DRAFTS) ───
export function validatePreviewSecret(secret: string | null): boolean {
  return secret === PREVIEW_SECRET
}

export async function getPagePreview(slug: string): Promise<Page | null> {
  const result = await api<PaginatedDocs<Page>>(
    `/pages?where[slug][equals]=${encodeURIComponent(slug)}&limit=1&depth=2`,
    { draft: true }
  )
  return result.docs[0] ?? null
}

export async function getPostPreview(slug: string): Promise<Post | null> {
  const result = await api<PaginatedDocs<Post>>(
    `/posts?where[slug][equals]=${encodeURIComponent(slug)}&limit=1&depth=2`,
    { draft: true }
  )
  return result.docs[0] ?? null
}
