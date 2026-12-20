import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

const API_URL = 'http://localhost:8081'

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/filmes': API_URL,
    },
  },
})
