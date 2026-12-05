import {AboutPage, ContactPage, ServicesPage} from './Subpages.jsx'
import {PricingPage} from './PricingPage.jsx'
import {PortfolioPage, ProjectPage} from './portfolio/Portfolio.jsx'
import {projects} from './portfolio/projects.mjs'

const subpages = {
  sluzby: ServicesPage,
  cenik: PricingPage,
  'o-nas': AboutPage,
  kontakt: ContactPage,
  portfolio: PortfolioPage,
}

export function Subpage({page}) {
  const Page = subpages[page]
  if (Page) return <Page />

  const project = projects.find(({slug}) => page === `portfolio/${slug}`)
  if (project) return <ProjectPage project={project} />

  throw new Error(`Unknown page: ${page}`)
}
