import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { fileURLToPath, URL } from 'node:url'

// base path GitHub Pages. Ganti sesuai nama repository:
// https://<username>.github.io/<nama-repo>/
// Bisa juga dioverride lewat environment variable VITE_BASE_PATH.
const repoName = 'laporan-magang-kemenkes'

export default defineConfig({
  base: process.env.VITE_BASE_PATH || `/${repoName}/`,
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
})
