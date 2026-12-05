import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {test} from 'node:test'
import nodemailer from 'nodemailer'
import {GET, POST} from '../api/contact.js'
import viteConfig from '../vite.config.js'
import {pricingProjectTypes, defaultProjectTypes} from '../src/project-types.mjs'

const readOutput = path => readFile(new URL(`../dist/${path}`, import.meta.url), 'utf8')

const publicPrices = [
  'od 5 990 Kč', 'od 9 990 Kč', 'od 14 990 Kč', 'od 24 990 Kč', 'od 24 990 Kč',
  'od 5 990 Kč', 'od 490 Kč měsíčně', 'Individuální kalkulace', 'Individuální kalkulace', 'Individuální kalkulace',
]

test('produkční HTML obsahuje všech deset nabídek, metadata, FAQ a interní odkazy', async () => {
  const [html, home, services, portfolio, sitemap] = await Promise.all([
    readOutput('cenik/index.html'), readOutput('index.html'), readOutput('sluzby/index.html'),
    readOutput('portfolio/index.html'), readOutput('sitemap.xml'),
  ])

  assert.match(html, /data-page="cenik"><div/)
  assert.match(html, /<html lang="cs">/)
  assert.match(html, /<link rel="canonical" href="https:\/\/www\.metadevhouse\.cz\/cenik\/"/)
  assert.match(html, /name="robots" content="index,follow/)
  assert.match(html, /<a href="\/cenik\/" aria-current="page"[^>]*>Ceník<\/a>/)
  assert.match(html, /<meta name="description" content="Orientační ceny/)
  assert.match(html, /není plátcem DPH/)
  assert.equal((html.match(/<details>/g) ?? []).length, 5)
  const prices = [...html.matchAll(/class="pricing-(?:amount|quote)">([^<]+)</g)].map(([, price]) => price)
  assert.deepEqual(prices, publicPrices)

  for (const [slug, name] of pricingProjectTypes) {
    assert.ok(html.includes(`href="/kontakt/?sluzba=${slug}#poptavka"`), name)
    assert.ok(html.includes(`>${name}</h3>`), name)
  }
  for (const page of [home, services, portfolio]) {
    assert.ok(page.includes('href="/cenik/"'))
    assert.ok(page.includes('href="/portfolio/"'))
  }
  assert.equal(sitemap.split('<loc>https://www.metadevhouse.cz/cenik/</loc>').length, 2)
})

test('náhled přesměruje ceník bez koncového lomítka a zachová parametry', () => {
  let middleware
  viteConfig.plugins.find(plugin => plugin.name === 'canonical-directory-paths')
    .configurePreviewServer({middlewares: {use: handler => {middleware = handler}}})
  let status, headers, ended = false
  middleware({url: '/cenik?zdroj=test'}, {
    writeHead(code, responseHeaders) {status = code; headers = responseHeaders},
    end() {ended = true},
  }, () => assert.fail('Cestu měl převzít redirect.'))
  assert.equal(status, 308)
  assert.deepEqual(headers, {Location: '/cenik/?zdroj=test'})
  assert.equal(ended, true)
})

test('poptávka přijme staré i nové volby a odmítne neznámou položku bez SMTP', async context => {
  for (const key of ['ZOHO_SMTP_HOST', 'ZOHO_SMTP_USER', 'ZOHO_SMTP_PASSWORD']) {
    const previous = process.env[key]
    process.env[key] = 'testing.invalid'
    context.after(() => {
      if (previous === undefined) delete process.env[key]
      else process.env[key] = previous
    })
  }
  const sent = []
  context.mock.method(nodemailer, 'createTransport', () => ({sendMail: async data => sent.push(data)}))
  assert.deepEqual(await GET().json(), {available: true})
  const endpoint = 'http://127.0.0.1:4174/api/contact'
  const payload = {name: 'Zkušební kontakt', email: 'test@example.invalid', message: 'Test formuláře', website: ''}
  const request = (projectType, origin = new URL(endpoint).origin) => new Request(endpoint, {
    method: 'POST', headers: {origin, 'Content-Type': 'application/json'},
    body: JSON.stringify({...payload, projectType}),
  })

  const types = [...defaultProjectTypes, ...pricingProjectTypes.values()]
  for (const type of types) {
    assert.equal((await POST(request(type))).status, 200, type)
  }
  assert.deepEqual(sent.map(mail => mail.subject), types.map(type => `Nová poptávka: ${type}`))
  assert.equal((await POST(request('Neznámá služba'))).status, 400)
  assert.equal((await POST(request('Redesign webu', 'https://example.invalid'))).status, 403)
  assert.equal(sent.length, types.length)
})
