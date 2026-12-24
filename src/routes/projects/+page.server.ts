import { toProjectItem } from '../../lib/server/lists'
import { site } from '../../lib/server/site'

export const prerender = true
export const load = () => ({ projects: site().projects.map(toProjectItem) })
