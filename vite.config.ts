import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      input: {
        main: 'index.html',
        reviews: 'reviews.html',
        faq: 'faq.html',
        esMain: 'es/index.html',
        esReviews: 'es/reviews.html',
        esFaq: 'es/faq.html',
      },
    },
  },
})
