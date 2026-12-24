import { baseUrl, siteName } from '../site'
import type { Page } from './content'

const xml = (s = '') => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

export const rss = (posts: Page[]) => `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>${xml(siteName)}</title>
    <link>${baseUrl}</link>
    <description>posts by renan martins</description>
${posts.map((p) => `    <item>
      <title>${xml(p.title)}</title>
      <link>${baseUrl}${xml(encodeURI(p.path))}</link>
      <guid>${baseUrl}${xml(encodeURI(p.path))}</guid>
      <description>${xml(p.summary)}</description>
      <pubDate>${new Date(p.date!).toUTCString()}</pubDate>
    </item>`).join('\n')}
  </channel>
</rss>
`

export const sitemap = (pages: Page[]) => `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${[{ path: '' }, { path: '/blog' }, { path: '/projects' }, { path: '/design' }, ...pages.filter((p) => p.hasBody && !p.hidden)]
  .map((p) => `  <url><loc>${baseUrl}${xml(encodeURI(p.path))}</loc>${'date' in p && p.date ? `<lastmod>${p.date}</lastmod>` : ''}</url>`).join('\n')}
</urlset>
`
