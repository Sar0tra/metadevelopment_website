import {readFile, writeFile, rm} from 'node:fs/promises'

const {render} = await import('../dist-ssr/entry-server.js')
for (const page of ['home', 'sluzby', 'o-nas', 'kontakt']) {
  const path = new URL(page === 'home' ? '../dist/index.html' : `../dist/${page}/index.html`, import.meta.url)
  const html = await readFile(path, 'utf8')
  const marker = page === 'home' ? '<div id="root"></div>' : `<div id="root" data-page="${page}"></div>`
  if (!html.includes(marker)) throw new Error(`Missing #root marker in built ${page}`)
  await writeFile(path, html.replace(marker, `<div id="root"${page === 'home' ? '' : ` data-page="${page}"`}>${render(page)}</div>`))
}
await rm(new URL('../dist-ssr/', import.meta.url), {recursive: true, force: true})
