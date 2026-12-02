import {renderToString} from 'react-dom/server'
import App from './App.jsx'
import {Subpage} from './pages.jsx'

export function render(page = 'home') {
  return renderToString(page === 'home' ? <App /> : <Subpage page={page} />)
}
