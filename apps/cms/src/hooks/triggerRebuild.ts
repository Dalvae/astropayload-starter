import type { CollectionAfterChangeHook } from 'payload'

export const triggerRebuild: CollectionAfterChangeHook = async ({ doc, operation }) => {
  if (process.env.NODE_ENV !== 'production') return doc
  if (!process.env.ASTRO_REBUILD_URL) return doc

  // Solo trigger en create/update, no en read
  if (operation === 'create' || operation === 'update') {
    try {
      await fetch(process.env.ASTRO_REBUILD_URL, {
        method: 'POST',
        headers: {
          'x-rebuild-secret': process.env.ASTRO_REBUILD_SECRET || '',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          collection: doc.collection,
          id: doc.id,
          operation,
        }),
      })
      console.log(`[Rebuild] Triggered for ${operation}`)
    } catch (err) {
      console.error('[Rebuild] Failed:', err)
    }
  }

  return doc
}