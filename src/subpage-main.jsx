import {StrictMode} from 'react'
import {createRoot, hydrateRoot} from 'react-dom/client'
import './index.css'
import {Subpage} from './pages.jsx'

const root = document.getElementById('root')
const app = <StrictMode><Subpage page={root.dataset.page} /></StrictMode>
if (root.hasChildNodes()) hydrateRoot(root, app)
else createRoot(root).render(app)
