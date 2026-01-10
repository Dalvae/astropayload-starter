import type { GlobalConfig } from 'payload'
import { linkField } from '../fields/link'

export const Footer: GlobalConfig = {
  slug: 'footer',
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'columns',
      type: 'array',
      fields: [
        {
          name: 'title',
          type: 'text',
        },
        {
          name: 'links',
          type: 'array',
          fields: [
            linkField(),
          ],
        },
      ],
    },
    {
      name: 'socialLinks',
      type: 'group',
      fields: [
        {
          name: 'useSiteConfig',
          type: 'checkbox',
          defaultValue: true,
          admin: {
            description: 'Use social links defined in Site Config.',
          },
        },
      ],
    },
    {
      name: 'copyright',
      type: 'text',
    },
    {
      name: 'bottomText',
      type: 'richText',
      admin: {
        description: 'Rich text area for legal links or additional info.',
      },
    },
  ],
}
