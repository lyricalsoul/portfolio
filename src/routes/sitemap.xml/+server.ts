import { sitemap } from '../../lib/server/feeds'
import { site } from '../../lib/server/site'

export const prerender = true
export const GET = () => new Response(sitemap(site().pages), { headers: { 'content-type': 'application/xml' } })
