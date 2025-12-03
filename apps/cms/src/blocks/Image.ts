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