import {useState} from 'react'
import {AnimatePresence, LayoutGroup, motion} from 'framer-motion'
import {ArrowUpRight} from 'lucide-react'
import Marquee from './Marquee'
import {SERVICES} from '../services-data'

const row = {
    hidden: {opacity: 0, y: 20},
    visible: (i = 0) => ({
        opacity: 1,
        y: 0,
        transition: {duration: 0.6, delay: i * 0.08, ease: [0.16, 1, 0.3, 1]},
    }),
}

function ServiceRow({service, index, isOpen, onToggle}) {
    return (
        <motion.div
            layout="position"
            initial="hidden"
            whileInView="visible"
            viewport={{once: true, amount: 0.4}}
            custom={index}
            variants={row}
            transition={{layout: {duration: 0.35, ease: [0.16, 1, 0.3, 1]}}}
            className="border-b border-bone/10"
        >
            <button
                type="button"
                data-cursor="link"
                onClick={onToggle}
                className="group relative flex w-full items-center gap-6 overflow-hidden py-8 text-left"
            >
                <motion.span
                    initial={{scaleX: 0}}
                    animate={{scaleX: isOpen ? 1 : 0}}
                    transition={{duration: 0.4, ease: [0.16, 1, 0.3, 1]}}
                    className="absolute inset-0 origin-left bg-bone"
                />
                <span
                    className={`relative z-10 font-mono text-sm transition-colors duration-300 ${
                        isOpen ? 'text-ink/50' : 'text-fog'
                    }`}
                >
          {service.id}
        </span>

                <h3
                    className={`relative z-10 flex-1 font-display text-3xl transition-colors duration-300 sm:text-5xl ${
                        isOpen ? 'text-ink' : 'text-bone group-hover:text-fog'
                    }`}
                    dangerouslySetInnerHTML={{__html: service.title}}
                />

                <div
                    className={`relative z-10 hidden gap-2 sm:flex ${
                        isOpen ? 'text-ink/50' : 'text-fog'
                    }`}
                >
                    {service.tags.map((tag) => (
                        <span
                            key={tag}
                            className="rounded-full border border-current/30 px-3 py-1 font-mono text-[10px] uppercase tracking-widest"
                        >
              {tag}
            </span>
                    ))}
                </div>

                <motion.span
                    animate={{rotate: isOpen ? 45 : 0}}
                    transition={{duration: 0.3}}
                    className={`relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-colors duration-300 ${
                        isOpen ? 'border-ink/30 text-ink' : 'border-bone/20 text-bone'
                    }`}
                >
                    <ArrowUpRight className="h-4 w-4"/>
                </motion.span>
            </button>

            <AnimatePresence initial={false}>
                {isOpen && (
                    <motion.div
                        initial={{opacity: 0, y: -8}}
                        animate={{opacity: 1, y: 0}}
                        exit={{opacity: 0, y: -8}}
                        transition={{duration: 0.25, ease: [0.16, 1, 0.3, 1]}}
                    >
                        <div className="grid grid-cols-1 gap-10 pb-12 sm:grid-cols-[1.3fr_1fr_110px]">
                            <div>
                                <p className="max-w-lg text-base leading-relaxed text-fog">
                                    {service.detail}
                                </p>
                                <p className="mt-6 flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-acid">
                                    Typický rozsah
                                    <span className="h-1 w-1 rounded-full bg-acid"/>
                                    {service.timeline}
                                </p>
                            </div>

                            <ul className="flex flex-col gap-3">
                                {service.points.map((point) => (
                                    <li key={point} className="flex items-start gap-3 text-sm text-fog">
                                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-acid"/>
                                        {point}
                                    </li>
                                ))}
                            </ul>

                            <div className="h-24 w-24 text-acid">{service.shape}</div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    )
}

export default function Services() {
    const [openIndex, setOpenIndex] = useState(-1)

    return (
        <section id="services" className="relative bg-ink py-24 lg:py-32">
            <div className="mx-auto max-w-7xl px-6 lg:px-12">
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{once: true, amount: 0.5}}
                    variants={row}
                    className="mb-16 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between"
                >
                    <div>
                        <p className="font-mono text-xs uppercase tracking-[0.3em] text-acid">
                            Co stavíme — index
                        </p>
                        <h2 className="mt-4 font-display text-4xl text-bone sm:text-5xl">
                            Pět disciplín.
                            <br/>
                            Jedno studio.
                        </h2>
                    </div>
                    <p className="max-w-sm text-fog">
                        Žádné přehazování mezi agenturami. Všechno probíhá pod jednou
                        střechou — klikněte na řádek a zjistěte, jak to funguje.
                        <a href="/sluzby/" className="mt-5 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-acid hover:underline">Podrobně o službách <ArrowUpRight className="h-4 w-4"/></a>
                    </p>
                </motion.div>

                <LayoutGroup>
                    <div>
                        {SERVICES.map((service, index) => (
                            <ServiceRow
                                key={service.id}
                                service={service}
                                index={index}
                                isOpen={openIndex === index}
                                onToggle={() => setOpenIndex(openIndex === index ? -1 : index)}
                            />
                        ))}
                    </div>
                </LayoutGroup>
            </div>

            <Marquee
                className="mt-24 border-y border-bone/10 py-4"
                items={['REACT', 'NEXT.JS', 'NODE', 'TAILWIND', 'POSTGRES', 'DOCKER', 'TYPESCRIPT', 'FLUTTER', 'DART', 'JAVASCRIPT']}
            />
        </section>
    )
}
