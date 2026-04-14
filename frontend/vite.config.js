import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      manifest: {
        name: 'FOSSEE Workshop Portal',
        short_name: 'FOSSEE',
        description: 'Discover and book practical technical workshops.',
        theme_color: '#f8fafc',
        icons: [
          {
            src: 'https://cdn-icons-png.flaticon.com/512/3665/3665939.png', // Fallback PWA Icon
            sizes: '192x192',
            type: 'image/png'
          },
          {
            src: 'https://cdn-icons-png.flaticon.com/512/3665/3665939.png',
            sizes: '512x512',
            type: 'image/png'
          }
        ]
      }
    })
  ],
  server: {
    proxy: {
      '/workshop': 'http://localhost:8000',
      '/statistics': 'http://localhost:8000',
      '/admin': 'http://localhost:8000',
      '/data': 'http://localhost:8000',
      '/static': 'http://localhost:8000'
    }
  }
})
