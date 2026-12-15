import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// GitHub Pages sert le site dans /site-AIRA/ ; en développement il reste à la racine.
export default defineConfig(({ command }) => ({
  base: process.env.VITE_BASE || (command === 'build' ? '/site-AIRA/' : '/'),
  plugins: [react()],
}))
