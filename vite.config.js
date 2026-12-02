import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import {fileURLToPath, URL} from 'node:url'
import {subpagePaths} from './src/page-paths.mjs'

const directoryPaths = new Set(subpagePaths.map(page => `/${page}`))

function redirectDirectoryPaths(server) {
  server.middlewares.use((request, response, next) => {
    const url = new URL(request.url, 'http://localhost')
    if (!directoryPaths.has(url.pathname)) return next()

    response.writeHead(308, {Location: `${url.pathname}/${url.search}`})
    response.end()
  })
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    {
      name: 'canonical-directory-paths',
      configureServer: redirectDirectoryPaths,
      configurePreviewServer: redirectDirectoryPaths,
    },
  ],
  build: {
    rollupOptions: {
      input: Object.fromEntries(['index', ...subpagePaths.map(page => `${page}/index`)].map(name => [name, fileURLToPath(new URL(`${name}.html`, import.meta.url))])),
    },
  },
})
