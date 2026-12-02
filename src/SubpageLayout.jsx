import {Analytics} from '@vercel/analytics/react'
import Nav from './components/Nav'
import Footer from './components/Footer'
import CustomCursor from './components/CustomCursor'
import CookieNotice from './components/CookieNotice'

export function Frame({children, activeSection, portfolioCurrent}) {
  return (
    <div className="min-h-screen bg-ink text-bone">
      <a href="#main-content" className="sr-only z-[60] bg-acid px-4 py-3 text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
        Přejít na obsah
      </a>
      <CustomCursor />
      <Nav subpage activeSection={activeSection} portfolioCurrent={portfolioCurrent} />
      <main id="main-content" tabIndex={-1} className="scroll-mt-20 focus:outline-none">
        {children}
      </main>
      <Footer />
      <CookieNotice />
      {import.meta.env.PROD && import.meta.env.MODE !== 'local-preview' && <Analytics />}
    </div>
  )
}
