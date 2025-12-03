// Re-export types para que @repo/web los consuma
export * from './payload-types'
export type { PaginatedDocs } from 'payload'

// Export config para Local API
export { default as config } from './payload.config'