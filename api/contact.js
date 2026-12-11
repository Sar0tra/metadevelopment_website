import {createHmac} from 'node:crypto'
import {isIP} from 'node:net'
import {contactEmail} from '../server/contact-email.mjs'
import {defaultProjectTypes, pricingProjectTypes} from '../src/project-types.mjs'

const PROJECT_TYPES = new Set([...defaultProjectTypes, ...pricingProjectTypes.values()])
const MAX_BODY_BYTES = 32 * 1024
const RATE_WINDOW = 60_000
const RATE_LIMIT = 5
const MAX_CLIENTS = 4096
const rateWindows = new Map()
const UNAVAILABLE = 'Formulář je dočasně nedostupný. Napište nám prosím e-mail.'
const SEND_ERROR = 'Poptávku se nepodařilo potvrdit. Zkuste ji odeslat znovu za chvíli.'

function respond(body, status = 200, headers = {}) {
    return Response.json(body, {status, headers: {'Cache-Control': 'no-store', ...headers}})
}

export function GET() {
    return respond({available: Boolean(process.env.RESEND_API_KEY)})
}

function rateLimit(request, secret) {
    // Vercel supplies the public IP. Outside Vercel, use a shared local bucket.
    const forwardedIP = process.env.VERCEL === '1' ? request.headers.get('x-vercel-forwarded-for') : ''
    const client = forwardedIP && isIP(forwardedIP) ? forwardedIP : 'unknown'
    const key = createHmac('sha256', secret).update(`contact-rate/${client}`).digest('hex')
    const now = Date.now()
    const window = rateWindows.get(key)
    if (window && window.expires > now) {
        if (window.count >= RATE_LIMIT) return Math.ceil((window.expires - now) / 1000)
        window.count += 1
        return 0
    }

    // Windows expire in insertion order. Bound memory even under bursts from many IPs.
    rateWindows.delete(key)
    for (const [oldKey, oldWindow] of rateWindows) {
        if (oldWindow.expires > now) break
        rateWindows.delete(oldKey)
    }
    if (rateWindows.size >= MAX_CLIENTS) return RATE_WINDOW / 1000
    rateWindows.set(key, {count: 1, expires: now + RATE_WINDOW})
    return 0
}

async function readForm(request) {
    if (Number(request.headers.get('content-length')) > MAX_BODY_BYTES) return {tooLarge: true}
    if (!request.body) return {}
    const reader = request.body.getReader()
    const decoder = new TextDecoder('utf-8', {fatal: true})
    let bytes = 0
    let raw = ''
    try {
        for (;;) {
            const {done, value} = await reader.read()
            if (done) return {data: JSON.parse(raw + decoder.decode())}
            bytes += value.byteLength
            if (bytes > MAX_BODY_BYTES) return {tooLarge: true}
            raw += decoder.decode(value, {stream: true})
        }
    } catch {
        return {}
    } finally {
        void reader.cancel().catch(() => {})
    }
}

function validEmail(email) {
    const [local = '', domain = '', ...extra] = email.split('@')
    const atom = /^[a-z0-9!#$%&'*+/=?^_`{|}~-]+$/i
    const label = /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i
    const labels = domain.split('.')
    return email.length <= 254 && local.length <= 64 && extra.length === 0
        && local.split('.').every(part => atom.test(part))
        && labels.length >= 2 && labels.every(part => label.test(part))
}

export async function POST(request) {
    const apiKey = process.env.RESEND_API_KEY
    if (!apiKey) return respond({error: UNAVAILABLE}, 503)

    if (request.headers.get('origin') !== new URL(request.url).origin) {
        return respond({error: 'Požadavek nelze přijmout.'}, 403)
    }
    const mediaType = request.headers.get('content-type')?.split(';', 1)[0].trim().toLowerCase()
    if (mediaType !== 'application/json') {
        return respond({error: 'Neplatný formát požadavku.'}, 415)
    }

    // The local limit complements the project-wide Vercel Firewall rule on POST /api/contact.
    const retryAfter = rateLimit(request, apiKey)
    if (retryAfter) {
        return respond({error: 'Příliš mnoho pokusů. Počkejte prosím chvíli a zkuste to znovu.'}, 429, {'Retry-After': String(retryAfter)})
    }

    const {data, tooLarge} = await readForm(request)
    if (tooLarge) return respond({error: 'Zpráva je příliš dlouhá.'}, 413)
    if (!data || typeof data !== 'object' || Array.isArray(data)) {
        return respond({error: 'Neplatná data formuláře.'}, 400)
    }

    // A filled hidden field is treated as spam without contacting Resend.
    if (data.website) return respond({ok: true})

    const name = typeof data.name === 'string' ? data.name.trim() : ''
    const email = typeof data.email === 'string' ? data.email.trim() : ''
    const message = typeof data.message === 'string' ? data.message.replace(/\r\n?/g, '\n').trim() : ''
    const {projectType} = data

    // eslint-disable-next-line no-control-regex -- Names are printed in one line in the plain-text email.
    if (!name || name.length > 100 || /[\u0000-\u001f\u007f]/.test(name)
        || !validEmail(email) || !PROJECT_TYPES.has(projectType)
        || !message || message.length > 4000 || message.includes('\0')) {
        return respond({error: 'Zkontrolujte prosím vyplněné údaje.'}, 400)
    }

    const body = JSON.stringify(contactEmail({name, email, projectType, message}))
    const fingerprint = createHmac('sha256', apiKey).update(body).digest('hex')

    try {
        const response = await fetch('https://api.resend.com/emails', {
            method: 'POST',
            headers: {
                Authorization: `Bearer ${apiKey}`,
                'Content-Type': 'application/json',
                'Idempotency-Key': `web-contact/${fingerprint}`,
            },
            body,
            redirect: 'error',
            signal: AbortSignal.timeout(8000),
        })
        if (response.status === 409 || response.status === 429) {
            void response.body?.cancel().catch(() => {})
            return respond({error: SEND_ERROR}, 503, {'Retry-After': '5'})
        }
        if (!response.ok) {
            void response.body?.cancel().catch(() => {})
            return respond({error: SEND_ERROR}, 502)
        }
        const result = await response.json()
        if (typeof result?.id === 'string' && result.id) return respond({ok: true})
    } catch {
        // Provider errors can contain customer data. Return only a generic message.
    }
    return respond({error: SEND_ERROR}, 502)
}
