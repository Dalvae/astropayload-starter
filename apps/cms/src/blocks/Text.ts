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