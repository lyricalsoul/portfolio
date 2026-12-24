import { rss } from '../../lib/server/feeds'
import { site } from '../../lib/server/site'

export const GET = () => new Response(rss(site().posts), { headers: { 'content-type': 'text/xml' } })
