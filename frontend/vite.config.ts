import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

const API_URL = 'http://localhost:8081'
// O Spring serve tudo o que está em static/; assim a página e a API ficam na mesma origem, também em produção.
const BUILD_OUTPUT_DIR = '../src/main/resources/static'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    proxy: {
      '/filmes': API_URL,
    },
  },
  build: {
    outDir: BUILD_OUTPUT_DIR,
    // A pasta fica fora de frontend/: sem isto, o Vite não apaga os arquivos do build anterior.
    emptyOutDir: true,
  },
})
