import {projects} from './portfolio/projects.mjs'

export const subpagePaths = ['sluzby', 'cenik', 'o-nas', 'kontakt', 'portfolio', ...projects.map(({slug}) => `portfolio/${slug}`)]
