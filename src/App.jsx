import Hero from './components/Hero'
import Services from './components/Services'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Nav from './components/Nav'
import CustomCursor from './components/CustomCursor'
import CookieNotice from './components/CookieNotice'
import {FeaturedProjects} from './portfolio/Portfolio.jsx'
import {Analytics} from '@vercel/analytics/react'

function App() {
    return (
        <main className="min-h-screen bg-ink">
            <CustomCursor/>
            <Nav/>
            <Hero/>
            <Services/>
            <FeaturedProjects/>
            <Contact/>
            <Footer/>
            <CookieNotice/>
            {import.meta.env.PROD && import.meta.env.MODE !== 'local-preview' && <Analytics />}
            
        </main>
    )
}

export default App
