import {ArrowDownRight, ArrowUpRight} from 'lucide-react'
import {Analytics} from '@vercel/analytics/react'
import Nav from './components/Nav'
import Footer from './components/Footer'
import CustomCursor from './components/CustomCursor'
import CookieNotice from './components/CookieNotice'
import Contact from './components/Contact'
import {SERVICES} from './services-data'

function Frame({children}) {
  return <main className="min-h-screen overflow-hidden bg-ink text-bone">
    <CustomCursor/>
    <Nav subpage/>
    {children}
    <Footer/>
    <CookieNotice/>
    <Analytics/>
  </main>
}

function Intro({number, eyebrow, title, description, children}) {
  return <header className="relative border-b border-bone/10 pt-36 pb-20 sm:pt-44 sm:pb-28">
    <div className="pointer-events-none absolute inset-0 opacity-30 noise-overlay"/>
    <div className="relative mx-auto max-w-7xl px-6 lg:px-12">
      <nav aria-label="Drobečková navigace" className="font-mono text-xs uppercase tracking-[0.2em] text-fog"><a href="/" className="hover:text-acid">Úvod</a><span className="mx-3 text-acid">/</span><span aria-current="page">{eyebrow}</span></nav>
      <div className="mt-14 grid gap-10 lg:grid-cols-[minmax(0,1fr)_24rem] lg:items-end">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-acid">{number} — {eyebrow}</p>
          <h1 className="mt-5 max-w-4xl font-display text-6xl leading-[0.95] tracking-tight sm:text-7xl lg:text-8xl">{title}</h1>
        </div>
        <div><p className="max-w-sm text-lg leading-relaxed text-fog">{description}</p>{children}</div>
      </div>
    </div>
  </header>
}

function PageCta({label = 'Napište nám o projektu'}) {
  return <div className="border-t border-bone/10 bg-panel py-16 sm:py-24"><div className="mx-auto flex max-w-7xl flex-col gap-7 px-6 sm:flex-row sm:items-end sm:justify-between lg:px-12"><div><p className="font-mono text-xs uppercase tracking-[0.3em] text-acid">Další krok</p><h2 className="mt-4 font-display text-4xl sm:text-6xl">{label}</h2></div><a href="/kontakt/" className="inline-flex w-fit items-center gap-3 rounded-full border border-acid px-6 py-4 font-mono text-xs uppercase tracking-widest text-acid transition-colors hover:bg-acid hover:text-ink">Přejít na kontakt <ArrowUpRight className="h-4 w-4"/></a></div></div>
}

export function ServicesPage() {
  return <Frame>
    <Intro number="01" eyebrow="Služby" title={<>Co pro vás<br/><em className="text-acid">tvoříme.</em></>} description="Od prvního návrhu po funkční web, aplikaci nebo digitální produkt. Níže najdete oblasti, se kterými se na nás můžete obrátit."><a href="#prehled" className="mt-8 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-acid">Prohlédnout služby <ArrowDownRight className="h-4 w-4"/></a></Intro>
    <section id="prehled" aria-label="Přehled služeb" className="mx-auto max-w-7xl px-6 py-20 sm:py-28 lg:px-12">
      {SERVICES.map(service => <article key={service.id} className="grid gap-8 border-b border-bone/15 py-12 first:pt-0 lg:grid-cols-[5rem_minmax(0,1fr)_minmax(0,1fr)] lg:gap-12 lg:py-16">
        <span className="font-mono text-xs tracking-widest text-acid">{service.id} / 05</span>
        <div><h2 className="font-display text-4xl leading-tight sm:text-5xl">{service.title.replace('&amp;', '&')}</h2><div className="mt-6 flex flex-wrap gap-2">{service.tags.map(tag => <span key={tag} className="rounded-full border border-bone/20 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-fog">{tag}</span>)}</div><div className="mt-8 hidden h-20 w-20 text-acid lg:block" aria-hidden="true">{service.shape}</div></div>
        <div><p className="text-base leading-relaxed text-fog">{service.detail}</p><ul className="mt-8 grid gap-3">{service.points.map(point => <li key={point} className="flex gap-3 text-sm text-bone/80"><span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-acid"/>{point}</li>)}</ul><p className="mt-8 font-mono text-xs uppercase tracking-widest text-acid">Orientační rozsah: {service.timeline}</p></div>
      </article>)}
    </section>
    <PageCta/>
  </Frame>
}

export function AboutPage() {
  return <Frame>
    <Intro number="02" eyebrow="O nás" title={<>Digitální nápady.<br/><em className="text-acid">Skutečné řešení.</em></>} description="META-DevHouse s.r.o. je společnost se sídlem v Jablonci nad Nisou. Zabýváme se návrhem a vývojem webových prezentací, aplikací a digitálních produktů."/>
    <section className="mx-auto grid max-w-7xl gap-12 px-6 py-20 sm:py-28 lg:grid-cols-2 lg:gap-24 lg:px-12">
      <div><p className="font-mono text-xs uppercase tracking-[0.3em] text-acid">Naše zaměření</p><h2 className="mt-5 font-display text-4xl leading-tight sm:text-6xl">Nápad dostane<br/>vlastní podobu.</h2></div>
      <div className="space-y-6 text-lg leading-relaxed text-fog"><p>Věnujeme se webovým prezentacím, webovým a mobilním aplikacím, produktovému designu a technickému zázemí digitálních projektů.</p><p>Pokud připravujete nový projekt nebo potřebujete upravit stávající řešení, napište nám, co řešíte. Konkrétní postup a rozsah spolupráce domluvíme podle zadání.</p><a href="/sluzby/" className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-acid">Přehled služeb <ArrowUpRight className="h-4 w-4"/></a></div>
    </section>
    <section className="border-t border-bone/10 bg-panel"><div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 lg:grid-cols-2 lg:px-12"><div><p className="font-mono text-xs uppercase tracking-[0.3em] text-acid">Společnost</p><h2 className="mt-4 font-display text-4xl sm:text-5xl">Firemní údaje.</h2></div><dl className="grid gap-6 text-sm"><div className="border-b border-bone/10 pb-4"><dt className="font-mono text-xs uppercase tracking-widest text-fog">Název</dt><dd className="mt-2 text-bone">META-DevHouse s.r.o.</dd></div><div className="border-b border-bone/10 pb-4"><dt className="font-mono text-xs uppercase tracking-widest text-fog">IČO</dt><dd className="mt-2 text-bone">30315387</dd></div><div className="border-b border-bone/10 pb-4"><dt className="font-mono text-xs uppercase tracking-widest text-fog">Sídlo</dt><dd className="mt-2 text-bone">Korejská 1207/31, 466 01 Jablonec nad Nisou</dd></div><div><dt className="font-mono text-xs uppercase tracking-widest text-fog">Zápis v rejstříku</dt><dd className="mt-2 text-bone">Krajský soud v Ústí nad Labem, oddíl C, vložka 56790</dd></div></dl></div></section>
    <PageCta label="Pojďme si napsat."/>
  </Frame>
}

export function ContactPage() {
  return <Frame>
    <Intro number="03" eyebrow="Kontakt" title={<>Pojďme<br/><em className="text-acid">začít.</em></>} description="Máte konkrétní zadání, nebo teprve hledáte možnosti? Napište nám. Kontaktní formulář najdete hned níže."><a href="#poptavka" className="mt-8 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-acid">Přejít na formulář <ArrowDownRight className="h-4 w-4"/></a></Intro>
    <Contact/>
  </Frame>
}
