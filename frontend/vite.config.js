import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': 'http://localhost:5000',
      '/Imagenes1': 'http://localhost:5000',
      '/Imagenes2': 'http://localhost:5000',
      '/Imagenes3': 'http://localhost:5000',
      '/Imagenes4': 'http://localhost:5000',
    }
  }
})
