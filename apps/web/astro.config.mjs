import { defineConfig } from 'astro/config'
import tailwindcss from '@tailwindcss/vite'
import vercel from '@astrojs/vercel'
import { fileURLToPath, URL } from 'node:url'

export default defineConfig({
  output: 'static',
  adapter: vercel(),  // Required for API routes with prerender = false
  // Used by Astro as the canonical site for URLs (e.g. `Astro.site`).
  // Keep this set in staging/prod via the `SITE` env var.
  site: process.env.SITE || 'https://your-domain.com',

  image: {
    // Allow Astro to optimize images from these domains
    domains: ['localhost', 'cms', 'your-domain.com', 'your-cms.vercel.app'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**.vercel.app',
      },
    ],
  },

  // Inline all styles to eliminate render-blocking CSS
  build: {
    inlineStylesheets: 'always',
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
