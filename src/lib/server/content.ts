import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { basename, join, posix } from 'node:path'
import GithubSlugger from 'github-slugger'
import { Marked } from 'marked'
import { highlight } from 'sugar-high'
import { parse } from 'yaml'

export type Page = {
  path: string
  kind: 'post' | 'project' | 'subpage'
  title: string
  summary?: string
  date?: string
  image?: string
  url?: string
  github?: string
  order?: number
  featured: boolean
  hidden: boolean
  hasBody: boolean
  html: string
  links: { label: string; href: string }[]
  sections: { id: string; text: string }[]
}

const decode = (s: string) => { try { return decodeURIComponent(s) } catch { return s } }
const attr = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
const isDate = (s: unknown): s is string =>
  typeof s === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(s) && !isNaN(+new Date(s)) && new Date(s).toISOString().startsWith(s)

/** Reads and validates every note. Throws one error listing all problems, so a bad note fails the build. */
export function loadContent(dir: string, reserved: string[] = []) {
  const errors: string[] = []
  const attachments = new Set(existsSync(join(dir, 'attachments')) ? readdirSync(join(dir, 'attachments')).map((f) => f.normalize()) : [])
  const files = ['blog', 'projects']
    .flatMap((s) => existsSync(join(dir, s)) ? (readdirSync(join(dir, s), { recursive: true }) as string[]).map((f) => `${s}/${f}`) : [])
    .filter((f) => f.endsWith('.md'))
    .sort()
  const urlOf = (file: string) => '/' + file.replace(/\.md$/, '')
  const known = new Set(files)

  // images are looked up by file name, so it doesn't matter how the link spells the folder
  const image = (file: string, ref: string) => {
    if (/^https?:/.test(ref)) return ref
    const name = basename(decode(ref.replace(/^\[\[|\]\]$/g, '').split('|')[0])).normalize()
    if (!attachments.has(name)) errors.push(`${file}: missing image ${name}`)
    return `/attachments/${encodeURIComponent(name)}`
  }
  const link = (file: string, href: string) => {
    const [target, hash] = href.split('#')
    if (/^[a-z]+:/i.test(target) || !target.endsWith('.md')) return href
    const note = posix.join(posix.dirname(file), decode(target))
    if (!known.has(note)) errors.push(`${file}: link to missing note ${target}`)
    return urlOf(note) + (hash ? `#${hash}` : '')
  }
  const render = (file: string, body: string) => {
    const slugger = new GithubSlugger()
    const sections: Page['sections'] = []
    const html = new Marked({
      renderer: {
        heading({ tokens, depth, text }) {
          const slug = slugger.slug(text)
          const id = attr(slug)
          if (depth === 2) sections.push({ id: slug, text: this.parser.parseInline(tokens, this.parser.textRenderer) })
          return `<h${depth} id="${id}"><a class="anchor" href="#${id}" aria-label="link to this section"></a>${this.parser.parseInline(tokens)}</h${depth}>\n`
        },
        paragraph({ tokens }) {
          const inner = this.parser.parseInline(tokens)
          return tokens.length === 1 && tokens[0].type === 'image' ? `<figure>${inner}</figure>\n` : `<p>${inner}</p>\n`
        },
        link({ href, tokens }) {
          const to = link(file, href)
          const external = /^https?:/.test(to) ? ' target="_blank" rel="noopener noreferrer"' : ''
          return `<a href="${attr(to)}"${external}>${this.parser.parseInline(tokens)}</a>`
        },
        image({ href, text }) {
          // Obsidian puts the resize width (`497` or `497x300`) or the file name in the alt text
          const width = /^(\d+)(x\d+)?$/.exec(text)?.[1]
          const name = basename(decode(href))
          const alt = width || text === name || text === name.replace(/\.[^.]+$/, '') ? '' : text
          return `<img src="${attr(image(file, href))}" alt="${attr(alt)}"${width ? ` width="${width}"` : ''} loading="lazy">`
        },
        code: ({ text }) => `<pre><code>${highlight(text)}</code></pre>\n`,
      },
    }).parse(body, { async: false })
    return { html, sections }
  }

  const pages: Page[] = []
  const wanted: { file: string; from: string; to: string }[] = []
  for (const file of files) {
    const match = /^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)([\s\S]*)$/.exec(readFileSync(join(dir, file), 'utf8'))
    if (!match) { errors.push(`${file}: no frontmatter`); continue }
    let meta: Record<string, any>
    try { meta = parse(match[1]) ?? {} } catch (e) { errors.push(`${file}: ${(e as Error).message.split('\n')[0]}`); continue }
    if (meta.share === false) continue

    const kind = file.startsWith('blog/') ? 'post' : file.split('/').length > 2 ? 'subpage' : 'project'
    const hasBody = match[2].trim() !== ''
    if (!meta.title) errors.push(`${file}: title is required`)
    if ((kind === 'post' || meta.date != null) && !isDate(meta.date)) errors.push(`${file}: date must be a real YYYY-MM-DD date`)
    if (kind !== 'post' && !hasBody && !meta.url) errors.push(`${file}: needs either text or a url`)
    for (const r of meta.redirects ? [meta.redirects].flat() : []) wanted.push({ file, from: String(r), to: urlOf(file) })
    const links: Page['links'] = []
    for (const l of meta.links ? [meta.links].flat() : []) {
      const m = /^\[(.+)\]\((\S+)\)$/.exec(String(l).trim())
      if (m) links.push({ label: m[1], href: link(file, m[2]) })
      else errors.push(`${file}: link ${l} must look like [name](address)`)
    }
    if (meta.github && !links.some((l) => l.href === meta.github)) links.push({ label: 'source', href: meta.github })
    pages.push({
      path: urlOf(file), kind, hasBody,
      title: String(meta.title), summary: meta.summary, date: meta.date, url: meta.url, github: meta.github, order: meta.order,
      image: meta.image ? image(file, String(meta.image)) : undefined,
      featured: meta.featured === true, hidden: meta.hidden === true,
      links, ...render(file, match[2]),
    })
  }

  const taken = new Set([...pages.map((p) => p.path), ...reserved])
  const redirects = new Map<string, string>()
  for (const { file, from: raw, to } of wanted) {
    const from = raw.replace(/(.)\/$/, '$1')
    if (!/^\/[^/]/.test(from)) errors.push(`${file}: redirect ${raw} must start with a single / and name a path`)
    else if (taken.has(from)) errors.push(`${file}: redirect ${from} hides a real page`)
    else if (redirects.has(from)) errors.push(`${file}: redirect ${from} is already used by ${redirects.get(from)}`)
    else redirects.set(from, encodeURI(to))
  }
  // a project without text has no page, so its address leads to its url
  for (const p of pages) if (p.kind !== 'post' && !p.hasBody && p.url) redirects.set(p.path, p.url)
  if (errors.length) throw new Error(`Content problems:\n- ${errors.join('\n- ')}`)
  return { pages, redirects }
}
