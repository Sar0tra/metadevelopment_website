import {renderToString} from 'react-dom/server'
import App from './App.jsx'
import {AboutPage, ContactPage, ServicesPage} from './Subpages.jsx'

export function render(page = 'home') {
  const pages = {home: App, sluzby: ServicesPage, 'o-nas': AboutPage, kontakt: ContactPage}
  const Page = pages[page]
  if (!Page) throw new Error(`Unknown page: ${page}`)
  return renderToString(<Page />)
}
