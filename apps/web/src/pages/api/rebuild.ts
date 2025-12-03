import type { APIRoute } from 'astro'
import { exec } from 'child_process'
import { promisify } from 'util'

const execAsync = promisify(exec)

// No pre-render - siempre dinámico
export const prerender = false

export const POST: APIRoute = async ({ request }) => {
  const secret = request.headers.get('x-rebuild-secret')

  if (secret !== import.meta.env.ASTRO_REBUILD_SECRET) {
    return new Response(JSON.stringify({ error: 'Unauthorized' }), {
      status: 401,
      headers: { 'Content-Type': 'application/json' },
    })
  }

  const body = await request.json().catch(() => ({}))
  console.log('[Rebuild] Webhook received:', new Date().toISOString(), body)

  // Ejecutar build en background
  execAsync('pnpm build')
    .then(() => console.log('[Rebuild] Build completed'))
    .catch((err) => console.error('[Rebuild] Build failed:', err))

  return new Response(
    JSON.stringify({ success: true, message: 'Rebuild started' }),
    {
      status: 202,
      headers: { 'Content-Type': 'application/json' },
    },
  )
}