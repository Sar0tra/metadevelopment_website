import {motion} from 'framer-motion'
import {ArrowUpRight, Mail, Phone} from 'lucide-react'

export default function Contact() {
    return (
        <section id="poptavka" className="relative overflow-hidden bg-ink py-24 lg:py-32">
            <div className="pointer-events-none absolute inset-0 noise-overlay"/>
            <div className="relative mx-auto grid max-w-7xl grid-cols-1 gap-16 px-6 lg:grid-cols-12 lg:gap-8 lg:px-12">
                <motion.div initial={{opacity: 0, y: 20}} whileInView={{opacity: 1, y: 0}}
                            viewport={{once: true}} className="lg:col-span-6">
                    <p className="font-mono text-xs uppercase tracking-[0.3em] text-acid">05 — Poptávka</p>
                    <h2 className="mt-4 font-display text-5xl leading-[0.95] text-bone sm:text-6xl">Máte projekt?</h2>
                    <p className="mt-8 max-w-lg text-lg leading-relaxed text-fog">
                        Napište nám pár vět o tom, co potřebujete. Rádi s vámi probereme další krok.
                    </p>
                    <a href="mailto:info@metadev.cz?subject=Popt%C3%A1vka%20projektu"
                       className="mt-10 inline-flex items-center gap-3 rounded-full border border-acid px-7 py-4 font-mono text-xs uppercase tracking-widest text-acid transition-colors hover:bg-acid hover:text-ink">
                        Napsat poptávku <ArrowUpRight className="h-4 w-4"/>
                    </a>
                    <p className="mt-5 max-w-lg text-sm leading-relaxed text-fog">
                        Informace o zpracování údajů při e-mailové komunikaci najdete v{' '}
                        <a className="underline hover:text-bone" href="/ochrana-osobnich-udaju.html">zásadách ochrany osobních údajů</a>.
                    </p>
                </motion.div>
                <div className="flex flex-col justify-center gap-5 border-t border-bone/10 pt-8 lg:col-span-6 lg:border-l lg:border-t-0 lg:pl-16 lg:pt-0">
                    <a href="mailto:info@metadev.cz" className="flex items-center gap-3 text-bone hover:text-acid">
                        <Mail className="h-4 w-4 text-fog"/>info@metadev.cz
                    </a>
                    <a href="tel:+420608716133" className="flex items-center gap-3 text-bone hover:text-acid">
                        <Phone className="h-4 w-4 text-fog"/>+420 608 716 133
                    </a>
                </div>
            </div>
        </section>
    )
}
