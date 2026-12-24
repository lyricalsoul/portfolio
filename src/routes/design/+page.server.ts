import icon from '../../../icons/girae.png?url'
import { site } from '../../lib/server/site'

export const prerender = true
export const load = () => ({ icon, project: site().pages.find((p) => p.path === '/projects/girae' && p.hasBody)?.path })
