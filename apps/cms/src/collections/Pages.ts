import type { CollectionConfig } from 'payload'
import { slugField } from '../fields/slug'
import { Text, Image } from '../blocks'
import { triggerRebuild } from '../hooks/triggerRebuild'

export const Pages: CollectionConfig = {
  slug: 'pages',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'slug', '_status', 'updatedAt'],
    preview: (doc) => {
      if (doc?.slug) {
        const baseUrl = process.env.ASTRO_URL || 'http://localhost:4321'
        const secret = process.env.PREVIEW_SECRET || 'preview-secret'
        return `${baseUrl}/preview/pages/${doc.slug}?secret=${secret}`
      }
      return null
    },
  },
  versions: {
    drafts: {
      autosave: true,
    },
  },
  access: {
    read: () => true,
  },
  hooks: {
    afterChange: [triggerRebuild],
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