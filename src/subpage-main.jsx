import {StrictMode} from 'react'
import {createRoot, hydrateRoot} from 'react-dom/client'
import './index.css'
import {AboutPage, ContactPage, ServicesPage} from './Subpages.jsx'

const root = document.getElementById('root')
const pages = {sluzby: ServicesPage, 'o-nas': AboutPage, kontakt: ContactPage}
const Page = pages[root.dataset.page]
if (!Page) throw new Error('Unknown page')

const app = <StrictMode><Page/></StrictMode>
if (root.hasChildNodes()) hydrateRoot(root, app)
else createRoot(root).render(app)
