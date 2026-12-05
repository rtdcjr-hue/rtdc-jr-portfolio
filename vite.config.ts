import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// GitHub Pages serves project sites from https://<user>.github.io/<repo>/.
// A relative base ("./") makes every built asset path relative, so the same
// build works on a project site, a user site (<user>.github.io) or a custom
// domain without changes. Override with VITE_BASE if you ever need an
// absolute base, e.g. VITE_BASE=/rtdc-jr-portfolio/ npm run build
export default defineConfig({
  base: process.env.VITE_BASE ?? './',
  plugins: [react(), tailwindcss()],
  build: {
    target: 'es2020',
    cssCodeSplit: true,
  },
})
