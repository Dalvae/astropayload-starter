import type { Field } from 'payload'

export const linkField = (overrides: Partial<Field> = {}): Field => ({
  name: 'link',
  type: 'group',
  fields: [
    {
      name: 'type',
      type: 'radio',
      options: [
        { label: 'Internal', value: 'internal' },
        { label: 'External', value: 'external' },
      ],
      defaultValue: 'internal',
      admin: {
        layout: 'horizontal',
      },
    },
    {
      name: 'label',
      type: 'text',
      required: true,
    },
    {
      name: 'url',
      type: 'text',
      required: true,
      admin: {
        condition: (_, siblingData) => siblingData?.type === 'external',
      },
    },
    {
      name: 'reference',
      type: 'relationship',
      relationTo: ['pages', 'posts'],
      required: true,
      admin: {
        condition: (_, siblingData) => siblingData?.type === 'internal',
      },
    },
  ],
  ...overrides,
})