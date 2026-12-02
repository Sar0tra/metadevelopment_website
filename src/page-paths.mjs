import {projects} from './portfolio/projects.mjs'

export const subpagePaths = ['sluzby', 'o-nas', 'kontakt', 'portfolio', ...projects.map(({slug}) => `portfolio/${slug}`)]
