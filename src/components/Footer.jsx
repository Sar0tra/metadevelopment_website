export default function Footer() {
    return (
        <footer className="border-t border-bone/10 bg-ink py-10">
            <div
                className="mx-auto flex max-w-7xl flex-col items-center gap-6 px-6 text-center sm:flex-row sm:items-center sm:justify-between sm:text-left lg:px-12">

                <div className="flex flex-col gap-1 sm:gap-0.5">
                    <p className="font-mono text-xs uppercase tracking-[0.3em] text-fog">
                        META-DevHouse s.r.o.
                    </p>
                    <p className="font-mono text-xs uppercase tracking-[0.1em] text-fog">
                        Korejská 1207/31, 466 01 Jablonec nad Nisou
                    </p>
                    <p className="font-mono text-xs text-fog">
                        IČO 30315387 · zapsána u Krajského soudu v Ústí nad Labem, oddíl C, vložka 56790
                    </p>
                </div>
                <nav aria-label="Patička" className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 font-mono text-xs uppercase tracking-widest text-fog">
                    <a href="/sluzby/" data-cursor="link" className="transition-colors hover:text-bone">
                        Služby
                    </a>
                    <a href="/cenik/" data-cursor="link" className="transition-colors hover:text-bone">
                        Ceník
                    </a>
                    <a href="/portfolio/" data-cursor="link" className="transition-colors hover:text-bone">
                        Portfolio
                    </a>
                    <a href="/o-nas/" data-cursor="link" className="transition-colors hover:text-bone">
                        O nás
                    </a>
                    <a href="/kontakt/" data-cursor="link" className="transition-colors hover:text-bone">
                        Kontakt
                    </a>
                    <a
                        href="mailto:info@metadev.cz"
                        data-cursor="link"
                        className="transition-colors hover:text-bone"
                    >
                        E-mail
                    </a>
                    <a href="/ochrana-osobnich-udaju.html" className="transition-colors hover:text-bone">
                        Ochrana osobních údajů
                    </a>
                </nav>
                <p className="font-mono text-xs text-fog">
                    © 2026 META-DevHouse s.r.o. Všechna práva vyhrazena.
                </p>
            </div>
        </footer>
    )
}
