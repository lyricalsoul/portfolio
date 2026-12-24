import { dev } from '$app/env'
import { loadContent } from './content'

// real addresses that aren't notes, so a redirect can never be shadowed by them
const reserved = ['/blog', '/projects', '/design', '/rss', '/sitemap.xml', '/robots.txt', '/api/playing', '/scrobblrr/appcast.xml', '/resume.docx', '/resume-pt.docx']

function load() {
  const { pages, redirects } = loadContent('content', reserved)
  return {
    pages,
    redirects,
    posts: pages.filter((p) => p.kind === 'post' && !p.hidden).sort((a, b) => b.date!.localeCompare(a.date!)),
    projects: pages.filter((p) => p.kind === 'project' && !p.hidden).sort((a, b) => (a.order ?? Infinity) - (b.order ?? Infinity) || a.title.localeCompare(b.title)),
  }
}
let cached: ReturnType<typeof load> | undefined
/** Re-read on every call in dev so edits show up; read once in production. */
export const site = () => (dev ? load() : (cached ??= load()))
