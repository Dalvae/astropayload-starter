import type { CollectionConfig } from 'payload'
import { slugField } from '../fields/slug'
import { Text, Image } from '../blocks'
import { triggerRebuild } from '../hooks/triggerRebuild'

export const Posts: CollectionConfig = {
  slug: 'posts',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'slug', '_status', 'updatedAt'],
    preview: (doc) => {
      if (doc?.slug) {
        const baseUrl = process.env.ASTRO_URL || 'http://localhost:4321'
        const secret = process.env.PREVIEW_SECRET || 'preview-secret'
        return `${baseUrl}/preview/posts/${doc.slug}?secret=${secret}`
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
      name: 'excerpt',
      type: 'textarea',
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'content',
      type: 'blocks',
      blocks: [Text, Image],
    },
    slugField(),
  ],
}