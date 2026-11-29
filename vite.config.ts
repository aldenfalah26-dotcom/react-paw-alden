import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Konfigurasi Vite agar hasil build memakai path relatif untuk subfolder Netlify
export default defineConfig({
  base: './',
  plugins: [react()],
})