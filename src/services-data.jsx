import {motion} from 'framer-motion'

export const SERVICES = [
    {
        id: '01',
        title: 'Webové prezentace',
        tags: ['Firemní web', 'Landing page', 'Kampaně'],
        detail:
            'Marketingové weby a launch stránky, které udrží pozornost i po prvním scrollu — ne šablona s vaším logem. Každý web navrhujeme na míru vašemu příběhu a cílové skupině, ne podle hotové sady komponent.',
        points: [
            'Copywriting a struktura obsahu na míru',
            'Responzivní design pro všechna zařízení',
            'SEO základ a rychlé načítání stránky',
            'Napojení na analytiku a poptávkové formuláře',
        ],
        timeline: '2–5 týdnů',
        shape: (
            <svg viewBox="0 0 80 80" className="h-full w-full">
                <motion.rect
                    x="16" y="16" width="48" height="48" rx="2"
                    fill="none" stroke="currentColor" strokeWidth="1.5"
                    animate={{rotate: 360}}
                    transition={{duration: 12, repeat: Infinity, ease: 'linear'}}
                    style={{transformOrigin: '40px 40px'}}
                />
                <circle cx="40" cy="40" r="4" fill="currentColor"/>
            </svg>
        ),
    },
    {
        id: '02',
        title: 'Webové aplikace',
        tags: ['Dashboardy', 'Interní nástroje', 'SaaS'],
        detail:
            'Produkty stavěné na denní, reálné používání — datově bohaté, rychlé a odolné vůči skutečným uživatelům. Řešíme celý stack od databáze po rozhraní, takže nic nezůstává mezi dvěma dodavateli.',
        points: [
            'Návrh datového modelu a API',
            'Autentizace a řízení přístupových práv',
            'Škálovatelná infrastruktura a nasazení',
            'Testování, monitoring a chybové logy',
        ],
        timeline: '6–14 týdnů',
        shape: (
            <svg viewBox="0 0 80 80" className="h-full w-full">
                {[0, 1, 2].map((i) => (
                    <motion.circle
                        key={i}
                        cx="40" cy="40" r={10 + i * 10}
                        fill="none" stroke="currentColor" strokeWidth="1"
                        animate={{scale: [1, 1.06, 1]}}
                        transition={{duration: 3, repeat: Infinity, delay: i * 0.3, ease: 'easeInOut'}}
                        style={{transformOrigin: '40px 40px'}}
                    />
                ))}
            </svg>
        ),
    },
    {
        id: '03',
        title: 'Mobilní aplikace',
        tags: ['iOS', 'Android', 'PWA'],
        detail:
            'Nativní i hybridní aplikace, které se cítí jako doma na každém zařízení. Využíváme moderní frameworky, takže vývoj je rychlý a údržba levná — ať už stavíte pro iOS, Android nebo obojí.',
        points: [
            'Nativní výkon a přístup k hardwaru',
            'Offline režim a push notifikace',
            'Distribuce přes App Store / Google Play',
            'Testování na reálných zařízeních',
        ],
        timeline: '8–16 týdnů',
        shape: (
            <svg viewBox="0 0 80 80" className="h-full w-full">
                <motion.rect
                    x="28" y="12" width="24" height="56" rx="4"
                    fill="none" stroke="currentColor" strokeWidth="1.5"
                    animate={{rotate: [0, 4, 0, -4, 0]}}
                    transition={{duration: 6, repeat: Infinity, ease: 'easeInOut'}}
                    style={{transformOrigin: '40px 40px'}}
                />
                <circle cx="40" cy="60" r="2" fill="currentColor"/>
            </svg>
        ),
    },
    {
        id: '04',
        title: 'Produktový design',
        tags: ['Design systémy', 'UX', 'Prototypy'],
        detail:
            'Rozhraní navržená tak, aby přežila i druhé a třetí vydání — konzistentní, zdokumentovaná a předaná vašemu týmu v pořádku. Design a kód vznikají společně, takže nic se při předání "neztratí v překladu".',
        points: [
            'Wireframy a mapování uživatelských toků',
            'Znovupoužitelná komponentová knihovna',
            'Klikatelné prototypy s reálnými daty',
            'Předání ve Figmě i přímo v kódu',
        ],
        timeline: '3–6 týdnů',
        shape: (
            <svg viewBox="0 0 80 80" className="h-full w-full">
                <motion.path
                    d="M40 12 L68 60 H12 Z"
                    fill="none" stroke="currentColor" strokeWidth="1.5"
                    animate={{rotate: [0, 8, 0, -8, 0]}}
                    transition={{duration: 6, repeat: Infinity, ease: 'easeInOut'}}
                    style={{transformOrigin: '40px 44px'}}
                />
            </svg>
        ),
    },
    {
        id: '05',
        title: 'Systémy &amp; infrastruktura',
        tags: ['Výkon', 'Nasazení', 'Monitoring'],
        detail:
            'Nudná, ale kritická práce — CI, hosting, observabilita — nastavené jednou a správně, ať vás nic nebudí ve 2 ráno. Řešíme i migrace a audit stávající infrastruktury, pokud na něčem už stavíte.',
        points: [
            'CI/CD pipeline pro rychlé a bezpečné nasazení',
            'Hosting, škálování a optimalizace výkonu',
            'Monitoring, alerting a incident response',
            'Zálohy a bezpečnostní audit',
        ],
        timeline: 'Průběžně / dle rozsahu',
        shape: (
            <svg viewBox="0 0 80 80" className="h-full w-full">
                {[18, 40, 62].map((y, i) => (
                    <motion.rect
                        key={y}
                        x="16" y={y - 0.75} width="48" height="1.5"
                        fill="currentColor"
                        initial={{scaleX: 0}}
                        animate={{scaleX: 1}}
                        transition={{
                            duration: 1.2,
                            delay: i * 0.15,
                            repeat: Infinity,
                            repeatType: 'reverse',
                            repeatDelay: 1
                        }}
                        style={{transformOrigin: '16px center', transformBox: 'fill-box'}}
                    />
                ))}
            </svg>
        ),
    },
]
