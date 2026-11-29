import {useEffect, useState} from 'react'

const STORAGE_KEY = 'metadevhouse-cookie-notice-dismissed'

function wasDismissed() {
    try {
        return window.sessionStorage.getItem(STORAGE_KEY) === '1'
    } catch {
        return false
    }
}

export default function CookieNotice() {
    const [visible, setVisible] = useState(true)

    useEffect(() => {
        if (wasDismissed()) setVisible(false)
    }, [])

    if (!visible) return null

    const dismiss = () => {
        setVisible(false)
        try {
            window.sessionStorage.setItem(STORAGE_KEY, '1')
        } catch {
            // The notice still closes when browser storage is unavailable.
        }
    }

    return (
        <aside
            aria-label="Informace o cookies"
            className="fixed inset-x-4 bottom-4 z-50 mx-auto max-w-2xl rounded-2xl border border-bone/20 bg-panel p-5 text-bone shadow-2xl shadow-black/50 sm:bottom-6 sm:p-6"
        >
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-6">
                <div className="flex-1">
                    <h2 className="font-display text-xl">Cookies a soukromí</h2>
                    <p className="mt-2 text-sm leading-relaxed text-fog">
                        Návštěvnost měříme pomocí Vercel Web Analytics bez analytických cookies. Pro zapamatování zavření tohoto upozornění používáme jen technické úložiště po dobu otevřené relace prohlížeče.
                    </p>
                    <a href="/ochrana-osobnich-udaju.html" className="mt-3 inline-block text-sm text-acid underline underline-offset-4 hover:text-bone">
                        Více o ochraně osobních údajů
                    </a>
                </div>
                <button
                    type="button"
                    onClick={dismiss}
                    className="shrink-0 rounded-full bg-acid px-6 py-3 font-mono text-xs font-semibold uppercase tracking-widest text-ink transition-colors hover:bg-bone focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-acid"
                >
                    Rozumím
                </button>
            </div>
        </aside>
    )
}
