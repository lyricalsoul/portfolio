import { baseUrl } from '../../lib/site'

export const prerender = true
export const GET = () => new Response(`User-Agent: *\nAllow: /\n\nSitemap: ${baseUrl}/sitemap.xml\n`)
