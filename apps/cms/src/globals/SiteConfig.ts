import type { GlobalConfig } from 'payload'

export const SiteConfig: GlobalConfig = {
  slug: 'site-config',
  access: {
    read: () => true,
  },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'General',
          fields: [
            {
              name: 'siteName',
              type: 'text',
              required: true,
            },
            {
              name: 'siteUrl',
              type: 'text',
              required: true,
            },
            {
              name: 'defaultDescription',
              type: 'textarea',
            },
          ],
        },
        {
          label: 'Identity',
          fields: [
            {
              name: 'logo',
              type: 'upload',
              relationTo: 'media',
              required: true,
            },
            {
              name: 'favicon',
              type: 'upload',
              relationTo: 'media',
            },
            {
              name: 'socialLinks',
              type: 'array',
              fields: [
                {
                  name: 'platform',
                  type: 'select',
                  options: [
                    { label: 'Facebook', value: 'facebook' },
                    { label: 'Instagram', value: 'instagram' },
                    { label: 'Twitter/X', value: 'twitter' },
                    { label: 'LinkedIn', value: 'linkedin' },
                    { label: 'YouTube', value: 'youtube' },
                  ],
                },
                {
                  name: 'url',
                  type: 'text',
                  required: true,
                },
              ],
            },
          ],
        },
        {
          label: 'Theming',
          fields: [
            {
              name: 'primaryColor',
              type: 'text',
              defaultValue: '#3b82f6',
              admin: {
                description: 'Hex code for primary color (e.g., #3b82f6)',
              },
            },
            {
              name: 'secondaryColor',
              type: 'text',
              defaultValue: '#1e293b',
              admin: {
                description: 'Hex code for secondary color (e.g., #1e293b)',
              },
            },
            {
              name: 'accentColor',
              type: 'text',
              defaultValue: '#f59e0b',
              admin: {
                description: 'Hex code for accent color (e.g., #f59e0b)',
              },
            },
          ],
        },
        {
          label: 'SEO',
          fields: [
            {
              name: 'defaultOgImage',
              type: 'upload',
              relationTo: 'media',
            },
            {
              name: 'googleAnalyticsId',
              type: 'text',
            },
            {
              name: 'customScripts',
              type: 'code',
              admin: {
                language: 'html',
              },
            },
          ],
        },
      ],
    },
  ],
}
