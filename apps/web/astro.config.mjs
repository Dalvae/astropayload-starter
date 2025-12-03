import { defineConfig } from 'astro/config'
import node from '@astrojs/node'
import tailwindcss from '@tailwindcss/vite'
import { fileURLToPath, URL } from 'node:url'

export default defineConfig({
  output: 'hybrid',  // SSG por defecto, SSR para preview

  adapter: node({
    mode: 'standalone',
  }),

  image: {
    domains: ['localhost', 'cms'],
  },

  vite: {
    plugins: [tailwindcss()],
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
      },
    },
    server: {
      watch: {
        usePolling: true, // Necesario para Docker
      },
    },
  },
})
