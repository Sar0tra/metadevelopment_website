import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import {fileURLToPath, URL} from 'node:url'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: Object.fromEntries(['index', 'sluzby/index', 'o-nas/index', 'kontakt/index'].map(name => [name, fileURLToPath(new URL(`${name}.html`, import.meta.url))])),
    },
  },
})
