import {readFile, writeFile, rm} from 'node:fs/promises'
import {subpagePaths} from '../src/page-paths.mjs'

const output = process.argv.includes('--local-preview') ? 'dist-preview' : 'dist'
const ssrDirectory = new URL(`../${output}-ssr/`, import.meta.url)
const {render} = await import(new URL('entry-server.js', ssrDirectory).href)
for (const page of ['home', ...subpagePaths]) {
  const path = new URL(page === 'home' ? `../${output}/index.html` : `../${output}/${page}/index.html`, import.meta.url)
  const html = await readFile(path, 'utf8')
  const marker = page === 'home' ? '<div id="root"></div>' : `<div id="root" data-page="${page}"></div>`
  if (!html.includes(marker)) throw new Error(`Missing #root marker in built ${page}`)
  await writeFile(path, html.replace(marker, `<div id="root"${page === 'home' ? '' : ` data-page="${page}"`}>${render(page)}</div>`))
}
await rm(ssrDirectory, {recursive: true, force: true})
