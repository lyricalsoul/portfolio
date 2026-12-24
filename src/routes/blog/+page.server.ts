import { toPostItem } from '../../lib/server/lists'
import { site } from '../../lib/server/site'

export const prerender = true
export const load = () => ({ posts: site().posts.map(toPostItem) })
