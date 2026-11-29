import {readFile, writeFile, rm} from 'node:fs/promises'

const {render} = await import('../dist-ssr/entry-server.js')
const path = new URL('../dist/index.html', import.meta.url)
const html = await readFile(path, 'utf8')
const marker = '<div id="root"></div>'

if (!html.includes(marker)) throw new Error('Missing #root marker in built index.html')

await writeFile(path, html.replace(marker, `<div id="root">${render()}</div>`))
await rm(new URL('../dist-ssr/', import.meta.url), {recursive: true, force: true})
