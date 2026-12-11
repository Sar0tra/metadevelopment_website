import assert from 'node:assert/strict'
import {test} from 'node:test'
import {GET, POST} from '../api/contact.js'
import {defaultProjectTypes, pricingProjectTypes} from '../src/project-types.mjs'

const ORIGIN = 'https://www.metadevhouse.cz'
const FORM = {name: "  Hana <Test> & D'Alba  ", email: 'test+web@example.invalid',
    projectType: defaultProjectTypes[0], message: 'První řádek\r\n<strong>Text</strong>', website: ''}

function request(form = FORM, {origin = ORIGIN, contentType = 'application/json', ip = '192.0.2.1', body = JSON.stringify(form)} = {}) {
    return new Request(`${ORIGIN}/api/contact`, {method: 'POST', duplex: 'half',
        headers: {origin, 'content-type': contentType, 'x-vercel-forwarded-for': ip}, body})
}

function configure(context, key) {
    for (const [name, value] of Object.entries({RESEND_API_KEY: key, VERCEL: '1'})) {
        const previous = process.env[name]
        if (value === undefined) delete process.env[name]
        else process.env[name] = value
        context.after(() => {
            if (previous === undefined) delete process.env[name]
            else process.env[name] = previous
        })
    }
}

test('bez Resend klíče vrací GET nedostupnost a POST nic neodesílá', async context => {
    configure(context)
    context.mock.method(globalThis, 'fetch', () => assert.fail('Nečekaný požadavek'))
    const status = GET()
    assert.equal(status.headers.get('cache-control'), 'no-store')
    assert.deepEqual(await status.json(), {available: false})
    assert.equal((await POST(request())).status, 503)
})

test('Resend dostane jednu interní zprávu s validovaným Reply-To, HTML a textem pro každý podporovaný typ', async context => {
    configure(context, 'test-contact-envelope')
    const sent = []
    context.mock.method(globalThis, 'fetch', async (url, options) => {
        assert.equal(url, 'https://api.resend.com/emails')
        assert.equal(options.method, 'POST')
        assert.equal(options.headers.Authorization, 'Bearer test-contact-envelope')
        assert.match(options.headers['Idempotency-Key'], /^web-contact\/[a-f0-9]{64}$/)
        sent.push(JSON.parse(options.body))
        return Response.json({id: 'synthetic-mail-id'})
    })
    assert.deepEqual(await GET().json(), {available: true})
    const types = [...defaultProjectTypes, ...pricingProjectTypes.values()]
    for (const [index, projectType] of types.entries()) {
        const result = await POST(request({...FORM, projectType}, {ip: `192.0.2.${index + 1}`}))
        assert.equal(result.status, 200, projectType)
        assert.deepEqual(await result.json(), {ok: true})
    }
    assert.equal(sent.length, types.length)
    for (const [index, mail] of sent.entries()) {
        assert.equal(mail.from, 'META-DevHouse – Webový formulář <form@notify.metadevhouse.cz>')
        assert.deepEqual(mail.to, ['info@metadevhouse.cz'])
        assert.equal(mail.reply_to, FORM.email)
        assert.equal(mail.subject, 'Nová poptávka – META-DevHouse')
        assert.ok(mail.text.includes(`Typ projektu: ${types[index]}`))
        assert.ok(mail.text.includes('První řádek\n<strong>Text</strong>'))
        assert.ok(mail.html.includes('Hana &lt;Test&gt; &amp; D&#39;Alba'))
        assert.ok(mail.html.includes('První řádek<br>&lt;strong&gt;Text&lt;/strong&gt;'))
    }
})

test('neplatný vstup, jiný origin, příliš velké tělo a honeypot nespouštějí doručení', async context => {
    configure(context, 'test-contact-validation')
    context.mock.method(globalThis, 'fetch', () => assert.fail('Nečekaný požadavek'))
    const invalid = [
        [403, request(FORM, {origin: 'https://example.invalid'})],
        [415, request(FORM, {contentType: 'application/json-invalid'})],
        [400, request(FORM, {body: '{'})],
        [400, request([])],
        [400, request({...FORM, email: 'name@example.invalid,other@example.invalid'})],
        [400, request({...FORM, email: 'name\r\n@example.invalid'}, {ip: '192.0.2.2'})],
        [400, request({...FORM, projectType: 'Neznámá služba'}, {ip: '192.0.2.2'})],
        [400, request({...FORM, message: 'a'.repeat(4001)}, {ip: '192.0.2.2'})],
        [413, request(FORM, {body: 'a'.repeat(32769), ip: '192.0.2.2'})],
        [200, request({...FORM, website: 'https://example.invalid'}, {ip: '192.0.2.2'})],
    ]
    for (const [status, submission] of invalid) {
        assert.equal((await POST(submission)).status, status)
    }
})

test('šestý požadavek ze stejné IP dostane 429 a okno po minutě vyprší', async context => {
    configure(context, 'test-contact-limit')
    const clock = context.mock.method(Date, 'now', () => 100_000)
    context.mock.method(globalThis, 'fetch', async () => Response.json({id: 'synthetic-mail-id'}))
    for (let count = 0; count < 5; count++) assert.equal((await POST(request())).status, 200)
    const blocked = await POST(request())
    assert.equal(blocked.status, 429)
    assert.equal(blocked.headers.get('retry-after'), '60')
    assert.equal((await POST(request(FORM, {ip: '192.0.2.2'}))).status, 200)
    clock.mock.mockImplementation(() => 160_000)
    assert.equal((await POST(request())).status, 200)
})

test('po nejistém výsledku posílá retry stejný idempotentní klíč i z další instance', async context => {
    configure(context, 'test-contact-retry')
    const keys = []
    context.mock.method(globalThis, 'fetch', async (url, options) => {
        keys.push(options.headers['Idempotency-Key'])
        if (keys.length === 1) throw new Error('Ztracená odpověď')
        if (keys.length === 2) return Response.json({name: 'concurrent_idempotent_requests'}, {status: 409})
        return Response.json({id: 'synthetic-mail-id'})
    })
    assert.equal((await POST(request())).status, 502)
    const anotherInstance = await import('../api/contact.js?another-instance')
    assert.equal((await anotherInstance.POST(request())).status, 503)
    assert.equal((await anotherInstance.POST(request({...FORM, name: FORM.name.trim(), message: FORM.message.replace('\r\n', '\n')}))).status, 200)
    assert.equal((await POST(request({...FORM, message: 'Jiná zpráva'}))).status, 200)
    assert.equal(new Set(keys.slice(0, 3)).size, 1)
    assert.notEqual(keys[0], keys[3])
})

test('chyby poskytovatele nepředávají citlivý obsah návštěvníkovi', async context => {
    configure(context, 'test-contact-error')
    const replies = [
        Response.json({message: 'interní údaj'}, {status: 401}),
        Response.json({message: 'interní údaj'}, {status: 429}),
        Response.json({message: 'interní údaj'}),
    ]
    context.mock.method(globalThis, 'fetch', async () => replies.shift())
    for (const status of [502, 503, 502]) {
        const result = await POST(request())
        assert.equal(result.status, status)
        assert.doesNotMatch(await result.text(), /interní údaj|test-contact-error/)
    }
})
