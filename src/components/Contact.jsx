import {useEffect, useRef, useState} from 'react'
import {motion} from 'framer-motion'
import {ArrowUpRight, Mail, Phone} from 'lucide-react'

import {defaultProjectTypes, pricingProjectTypes} from '../project-types.mjs'

const EMPTY_FORM = {name: '', email: '', projectType: defaultProjectTypes[0], message: '', website: ''}
const CONTACT_EMAIL = 'info@metadevhouse.cz'
const SEND_ERROR = 'Poptávku se nepodařilo potvrdit. Zkuste to za chvíli nebo nám napište e-mail.'
const RATE_LIMIT_ERROR = 'Příliš mnoho pokusů. Počkejte prosím chvíli a zkuste to znovu.'

export default function Contact({pricingSelection = false}) {
    const [availability, setAvailability] = useState('checking')
    const [form, setForm] = useState(EMPTY_FORM)
    const [status, setStatus] = useState('idle')
    const [error, setError] = useState('')
    const [requestedService, setRequestedService] = useState('')
    const sending = useRef(false)

    useEffect(() => {
        if (!pricingSelection) return
        const service = pricingProjectTypes.get(new URLSearchParams(window.location.search).get('sluzba'))
        if (!service) return
        setRequestedService(service)
        setForm(current => ({...current, projectType: service}))
    }, [pricingSelection])

    useEffect(() => {
        const controller = new AbortController()
        fetch('/api/contact', {cache: 'no-store', signal: controller.signal})
            .then(response => response.ok ? response.json() : {available: false})
            .then(data => setAvailability(data.available ? 'ready' : 'unavailable'))
            .catch(() => {
                if (!controller.signal.aborted) setAvailability('unavailable')
            })
        return () => controller.abort()
    }, [])

    const change = event => {
        const {name, value} = event.target
        setForm(current => ({...current, [name]: value}))
    }

    const submit = async event => {
        event.preventDefault()
        if (sending.current) return
        sending.current = true
        setStatus('sending')
        setError('')

        try {
            const response = await fetch('/api/contact', {
                method: 'POST',
                headers: {'Content-Type': 'application/json'},
                body: JSON.stringify(form),
                signal: AbortSignal.timeout(16000),
            })
            const result = await response.json().catch(() => null)
            if (!response.ok || result?.ok !== true) {
                const message = typeof result?.error === 'string' ? result.error : SEND_ERROR
                setError(response.status === 429 ? RATE_LIMIT_ERROR : message)
                setStatus('idle')
                return
            }
            setForm({...EMPTY_FORM, projectType: requestedService || EMPTY_FORM.projectType})
            setStatus('success')
        } catch {
            setError(SEND_ERROR)
            setStatus('idle')
        } finally {
            sending.current = false
        }
    }

    return (
        <section id="poptavka" className="relative overflow-hidden bg-ink py-24 lg:py-32">
            <div className="pointer-events-none absolute inset-0 noise-overlay"/>
            <div className="relative mx-auto grid max-w-7xl grid-cols-1 gap-16 px-6 lg:grid-cols-12 lg:gap-8 lg:px-12">
                <motion.div initial={{opacity: 0, y: 20}} whileInView={{opacity: 1, y: 0}}
                            viewport={{once: true}} className="lg:col-span-5">
                    <p className="font-mono text-xs uppercase tracking-[0.3em] text-acid">05 — Poptávka</p>
                    <h2 className="mt-4 font-display text-5xl leading-[0.95] text-bone sm:text-6xl">Máte projekt?</h2>
                    <p className="mt-8 max-w-sm text-lg leading-relaxed text-fog">
                        Napište nám pár vět o tom, co potřebujete. Rádi s vámi probereme další krok.
                    </p>
                    <div className="mt-10 flex flex-col gap-4 border-t border-bone/10 pt-8">
                        <a href={`mailto:${CONTACT_EMAIL}`} className="flex items-center gap-3 text-bone hover:text-acid">
                            <Mail className="h-4 w-4 text-fog"/>{CONTACT_EMAIL}
                        </a>
                        <a href="tel:+420608716133" className="flex items-center gap-3 text-bone hover:text-acid">
                            <Phone className="h-4 w-4 text-fog"/>+420 608 716 133
                        </a>
                    </div>
                </motion.div>

                <div className="lg:col-span-7">
                    {availability === 'checking' && <p className="text-fog" role="status">Načítám formulář…</p>}
                    {availability === 'unavailable' && (
                        <div className="rounded-2xl border border-bone/20 p-8 text-fog" role="status">
                            <p>Formulář je teď nedostupný. Poptávku nám prosím pošlete e-mailem.</p>
                            {requestedService && <p className="mt-3 text-bone">Vybraná služba · {requestedService}</p>}
                            <a href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(requestedService ? `Poptávka – ${requestedService}` : 'Poptávka projektu')}`}
                               className="mt-5 inline-flex items-center gap-2 text-acid underline underline-offset-4">
                                Napsat poptávku <ArrowUpRight className="h-4 w-4"/>
                            </a>
                        </div>
                    )}
                    {availability === 'ready' && status === 'success' && (
                        <div className="rounded-2xl border border-acid/30 p-8 text-bone" role="status">
                            <h3 className="font-display text-2xl">Poptávka byla odeslána.</h3>
                            <p className="mt-3 text-fog">Děkujeme, ozveme se vám e-mailem.</p>
                            <button type="button" onClick={() => setStatus('idle')}
                                    className="mt-6 text-sm text-acid underline underline-offset-4">Napsat další zprávu</button>
                        </div>
                    )}
                    {availability === 'ready' && status !== 'success' && (
                        <form method="post" action="/api/contact" onSubmit={submit} className="flex flex-col gap-7">
                            <div className="grid gap-7 sm:grid-cols-2">
                                <label className="text-xs uppercase tracking-widest text-fog">
                                    Jméno a příjmení
                                    <input name="name" value={form.name} onChange={change} readOnly={status === 'sending'} required maxLength={100} autoComplete="name"
                                           className="mt-3 w-full border-b border-bone/20 bg-transparent pb-3 text-lg normal-case tracking-normal text-bone outline-none focus:border-acid"/>
                                </label>
                                <label className="text-xs uppercase tracking-widest text-fog">
                                    E-mail
                                    <input name="email" type="email" value={form.email} onChange={change} readOnly={status === 'sending'} required maxLength={254} autoComplete="email"
                                           className="mt-3 w-full border-b border-bone/20 bg-transparent pb-3 text-lg normal-case tracking-normal text-bone outline-none focus:border-acid"/>
                                </label>
                            </div>
                            {pricingSelection ? (
                                <label className="text-xs uppercase tracking-widest text-fog">
                                    Typ projektu
                                    <select name="projectType" value={form.projectType} onChange={change} disabled={status === 'sending'}
                                            className="mt-3 block min-h-11 w-full rounded-md border border-bone/35 bg-panel px-3 py-2 text-base normal-case tracking-normal text-bone focus-visible:outline focus-visible:outline-2 focus-visible:outline-acid">
                                        {defaultProjectTypes.map(type => <option key={type}>{type}</option>)}
                                        <optgroup label="Služby z ceníku">
                                            {[...pricingProjectTypes.values()].map(type => <option key={type}>{type}</option>)}
                                        </optgroup>
                                    </select>
                                </label>
                            ) : <fieldset>
                                <legend className="text-xs uppercase tracking-widest text-fog">Typ projektu</legend>
                                <div className="mt-3 flex flex-wrap gap-3">
                                    {defaultProjectTypes.map(type => (
                                        <button key={type} type="button" onClick={() => setForm(current => ({...current, projectType: type}))}
                                                disabled={status === 'sending'}
                                                aria-pressed={form.projectType === type}
                                                className={`rounded-full border px-4 py-2 text-xs uppercase tracking-widest ${form.projectType === type ? 'border-acid bg-acid text-ink' : 'border-bone/20 text-fog hover:border-bone/40'}`}>
                                            {type}
                                        </button>
                                    ))}
                                </div>
                            </fieldset>}
                            <label className="text-xs uppercase tracking-widest text-fog">
                                O co jde?
                                <textarea name="message" value={form.message} onChange={change} readOnly={status === 'sending'} required maxLength={4000} rows={4}
                                          className="mt-3 w-full resize-y border-b border-bone/20 bg-transparent pb-3 text-lg normal-case tracking-normal text-bone outline-none focus:border-acid"/>
                            </label>
                            <label className="absolute -left-[10000px]" aria-hidden="true">
                                Webová stránka
                                <input name="website" value={form.website} onChange={change} tabIndex={-1} autoComplete="off"/>
                            </label>
                            <p className="text-sm leading-relaxed text-fog">
                                Odesláním poptávky nám předáte uvedené údaje. Jak s nimi nakládáme, popisují{' '}
                                <a href="/ochrana-osobnich-udaju.html" className="text-acid underline underline-offset-4">zásady ochrany osobních údajů</a>.
                            </p>
                            {error && <p role="alert" className="text-sm text-rust">{error}</p>}
                            <span role="status" className="sr-only">{status === 'sending' ? 'Odesílám poptávku…' : ''}</span>
                            <button type="submit" disabled={status === 'sending'}
                                    className="inline-flex w-fit items-center gap-3 rounded-full border border-acid px-7 py-4 text-xs uppercase tracking-widest text-acid hover:bg-acid hover:text-ink disabled:cursor-wait disabled:opacity-60">
                                {status === 'sending' ? 'Odesílám…' : 'Odeslat poptávku'} <ArrowUpRight className="h-4 w-4"/>
                            </button>
                        </form>
                    )}
                </div>
            </div>
        </section>
    )
}
