import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { VitePWA } from 'vite-plugin-pwa'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    vue(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.ico', 'pwa-192x192.png', 'pwa-512x512.png'],
      manifest: {
        name: 'Practice Hanzi',
        short_name: 'Hanzi',
        description: 'Practice reading common Chinese words in Hanzi.',
        theme_color: '#646cff',
        background_color: '#242424',
        display: 'standalone',
        start_url: '/practice-hanzi/',
        scope: '/practice-hanzi/',
        icons: [
          {
            src: 'pwa-192x192.png',
            sizes: '192x192',
            type: 'image/png',
            purpose: 'any',
          },
          {
            src: 'pwa-512x512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any',
          },
          {
            src: 'pwa-maskable-512x512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'maskable',
          },
        ],
      },
      workbox: {
        cleanupOutdatedCaches: true,
        globPatterns: ['**/*.{html,js,css,ico,png,svg}'],
        globIgnores: ['**/hsk*.js'],
        runtimeCaching: [
          {
            urlPattern: /\/assets\/hsk\d+.*\.js$/,
            handler: 'CacheFirst',
            options: {
              cacheName: 'hanzi-vocabulary-levels',
              expiration: {
                maxEntries: 10,
                maxAgeSeconds: 60 * 60 * 24 * 365,
              },
              cacheableResponse: {
                statuses: [0, 200],
              },
            },
          },
        ],
      },
    }),
  ],
  base: '/practice-hanzi/',
})
