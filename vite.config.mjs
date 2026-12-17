import { defineConfig } from 'vite'
import { fileURLToPath } from 'node:url'
import path from 'node:path'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

export default defineConfig({
  root: path.resolve(__dirname, 'src'),

  base: process.env.GITHUB_ACTIONS === 'true' ? '/2027techforum/' : '/',

  build: {
    outDir: '../dist',
    emptyOutDir: true
  },
  server: {
    port: 8080
  }
})