import type { Field, GroupField } from 'payload'

type BlockFieldsArgs = {
  name: string
  fields: Field[]
  interfaceName?: string
}

export const blockFields = ({
  name,
  fields,
  interfaceName,
}: BlockFieldsArgs): GroupField => ({
  name,
  type: 'group',
  interfaceName,
  admin: {
    hideGutter: true,
  },
  fields,
})