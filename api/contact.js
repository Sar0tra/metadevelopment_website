import nodemailer from 'nodemailer'

import {defaultProjectTypes, pricingProjectTypes} from '../src/project-types.mjs'

const PROJECT_TYPES = new Set([...defaultProjectTypes, ...pricingProjectTypes.values()])
const TO_ADDRESS = 'info@metadev.cz'
const JSON_HEADERS = {'Cache-Control': 'no-store'}

function configured() {
    return Boolean(process.env.ZOHO_SMTP_HOST && process.env.ZOHO_SMTP_USER && process.env.ZOHO_SMTP_PASSWORD)
}

function respond(body, status = 200) {
    return Response.json(body, {status, headers: JSON_HEADERS})
}

export function GET() {
    return respond({available: configured()})
}

export async function POST(request) {
    if (!configured()) return respond({error: 'Formulář je dočasně nedostupný. Napište nám prosím e-mail.'}, 503)

    const origin = request.headers.get('origin')
    if (origin !== new URL(request.url).origin) return respond({error: 'Požadavek nelze přijmout.'}, 403)
    if (!request.headers.get('content-type')?.startsWith('application/json')) {
        return respond({error: 'Neplatný formát požadavku.'}, 415)
    }

    let data
    try {
        const raw = await request.text()
        if (raw.length > 10000) return respond({error: 'Zpráva je příliš dlouhá.'}, 413)
        data = JSON.parse(raw)
    } catch {
        return respond({error: 'Neplatná data formuláře.'}, 400)
    }
    if (!data || typeof data !== 'object' || Array.isArray(data)) {
        return respond({error: 'Neplatná data formuláře.'}, 400)
    }

    // A hidden field catches simple automated submissions without storing their content.
    if (data.website) return respond({ok: true})

    const name = typeof data.name === 'string' ? data.name.trim() : ''
    const email = typeof data.email === 'string' ? data.email.trim() : ''
    const message = typeof data.message === 'string' ? data.message.trim() : ''
    const projectType = data.projectType

    if (!name || name.length > 100 || /[\r\n]/.test(name)
        || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254
        || !PROJECT_TYPES.has(projectType)
        || !message || message.length > 4000) {
        return respond({error: 'Zkontrolujte prosím vyplněné údaje.'}, 400)
    }

    try {
        const transport = nodemailer.createTransport({
            host: process.env.ZOHO_SMTP_HOST,
            port: 465,
            secure: true,
            auth: {user: process.env.ZOHO_SMTP_USER, pass: process.env.ZOHO_SMTP_PASSWORD},
            connectionTimeout: 10000,
            socketTimeout: 10000,
        })

        await transport.sendMail({
            from: process.env.ZOHO_SMTP_USER,
            to: TO_ADDRESS,
            replyTo: email,
            subject: `Nová poptávka: ${projectType}`,
            text: `Jméno: ${name}\nE-mail: ${email}\nTyp projektu: ${projectType}\n\n${message}`,
        })
        return respond({ok: true})
    } catch (error) {
        console.error('Contact form delivery failed:', error?.code || error?.name || 'unknown')
        return respond({error: 'Zprávu se nepodařilo odeslat. Napište nám prosím e-mail.'}, 502)
    }
}
