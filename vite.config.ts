import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
// base: './' keeps the static build working on GitHub Pages / any subpath.
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
})
