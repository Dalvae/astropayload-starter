import type { GlobalConfig } from 'payload'
import { linkField } from '../fields/link'

export const Header: GlobalConfig = {
  slug: 'header',
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'nav',
      type: 'array',
      fields: [
        linkField(),
      ],
    },
  ],
}