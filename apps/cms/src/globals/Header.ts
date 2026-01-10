import type { GlobalConfig } from 'payload'
import { linkField } from '../fields/link'

export const Header: GlobalConfig = {
  slug: 'header',
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'logoOverride',
      type: 'upload',
      relationTo: 'media',
      admin: {
        description: 'Optional: Override the default site logo for the header.',
      },
    },
    {
      name: 'nav',
      type: 'array',
      fields: [
        linkField(),
      ],
    },
    {
      name: 'cta',
      type: 'group',
      fields: [
        {
          name: 'showCta',
          type: 'checkbox',
          defaultValue: false,
        },
        linkField({
          name: 'link',
          admin: {
            condition: (_, siblingData) => siblingData?.showCta,
          },
        }),
      ],
    },
    {
      name: 'sticky',
      type: 'checkbox',
      defaultValue: true,
    },
  ],
}
