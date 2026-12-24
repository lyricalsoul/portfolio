import { expect, test } from 'bun:test'
import { mkdirSync, mkdtempSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { loadContent } from './content'

function site(files: Record<string, string>) {
  const dir = mkdtempSync(join(tmpdir(), 'content-'))
  for (const [name, body] of Object.entries(files)) {
    mkdirSync(dirname(join(dir, name)), { recursive: true })
    writeFileSync(join(dir, name), body)
  }
  return dir
}
const post = (body = '', extra = '') => `---\ntitle: Post\ndate: 2026-07-15\n${extra}\n---\n${body}`
const one = (files: Record<string, string>, path: string) => loadContent(site(files)).pages.find((p) => p.path === path)!

test('path is the URL, and nested project pages are not listed as projects', () => {
  const { pages } = loadContent(site({
    'blog/a.md': post('hi'),
    'projects/x.md': '---\ntitle: X\nurl: https://x.dev\n---\n',
    'projects/x/privacy.md': '---\ntitle: P\n---\nhi',
    '.obsidian/junk.md': 'ignored',
  }))
  expect(pages.map((p) => [p.path, p.kind, p.hasBody])).toEqual([
    ['/blog/a', 'post', true], ['/projects/x', 'project', false], ['/projects/x/privacy', 'subpage', true],
  ])
})
test('links between notes become site URLs', () => {
  const p = one({ 'blog/a.md': post('[x](../projects/x.md#install)'), 'projects/x.md': '---\ntitle: X\n---\nhi' }, '/blog/a')
  expect(p.html).toContain('href="/projects/x#install"')
})
test('images resolve by name, including spaces and accents', () => {
  const p = one({
    'blog/a.md': post('![](../attachments/Pasted%20image%201.png)\n\n![x](<../attachments/café.png>)', 'image: "[[Pasted image 1.png]]"'),
    'attachments/Pasted image 1.png': '', 'attachments/café.png': '',
  }, '/blog/a')
  expect(p.image).toBe('/attachments/Pasted%20image%201.png')
  expect(p.html).toContain('src="/attachments/Pasted%20image%201.png"')
  expect(p.html).toContain('src="/attachments/caf%C3%A9.png"')
})
test('Obsidian widths and file-name alt text are not shown as alt text', () => {
  const p = one({ 'blog/a.md': post('![497](../attachments/a%20b.png) ![a b](../attachments/a%20b.png) ![a cat](../attachments/a%20b.png)'), 'attachments/a b.png': '' }, '/blog/a')
  expect([...p.html.matchAll(/alt="([^"]*)"( width="\d+")?/g)].map((m) => [m[1], m[2] ?? ''])).toEqual([['', ' width="497"'], ['', ''], ['a cat', '']])
})
test('code is highlighted and escaped', () => {
  const { html } = one({ 'blog/a.md': post('```\nif (a < b) {}\n```') }, '/blog/a')
  expect(html).toContain('sh__')
  expect(html).not.toContain('a < b')
})
test('redirects map old paths to pages', () => {
  const { redirects } = loadContent(site({ 'projects/x.md': '---\ntitle: X\nredirects: [/x, /old/]\n---\nhi' }))
  expect([...redirects]).toEqual([['/x', '/projects/x'], ['/old', '/projects/x']])
})
test('every problem is reported at once, with the file name', () => {
  const dir = site({
    'blog/bad.md': '---\ntitle: [\n---\n', 'blog/none.md': 'no frontmatter', 'blog/date.md': '---\ntitle: T\ndate: 2026-02-31\n---\n',
    'blog/img.md': post('![](nope.png)'), 'blog/link.md': post('[a](gone.md)'), 'projects/empty.md': '---\ntitle: E\n---\n',
    'projects/r1.md': '---\ntitle: R\nredirects: [/same, /blog/img, /feed, nope]\n---\nhi', 'projects/r2.md': '---\ntitle: R\nredirects: [/same]\n---\nhi',
  })
  let message = ''
  try { loadContent(dir, ['/feed']) } catch (e) { message = (e as Error).message }
  for (const s of ['blog/bad.md', 'blog/none.md', 'blog/date.md: date', 'blog/img.md: missing image nope.png', 'blog/link.md: link to missing note gone.md',
    'projects/empty.md', 'projects/r2.md: redirect /same is already', 'redirect /blog/img hides', 'redirect /feed hides', 'redirect nope must'])
    expect(message).toContain(s)
})
test('headings with accents are reachable from in-page links', () => {
  const p = one({ 'blog/a.md': post('[x](#t%C3%BCrkiye-burslar%C4%B1)\n\n## Türkiye Bursları') }, '/blog/a')
  expect(p.html).toContain('id="türkiye-bursları"')
})
test('a project without text forwards its own address to its url', () => {
  const { redirects } = loadContent(site({ 'projects/x.md': '---\ntitle: X\nurl: https://x.dev/a%20b\n---\n' }))
  expect(redirects.get('/projects/x')).toBe('https://x.dev/a%20b')
})
test('links come from the properties, with the source added when it is missing', () => {
  const files = (links: string) => ({ 'projects/x.md': `---\ntitle: X\ngithub: https://github.com/a/x\nlinks: ${links}\n---\nhi`, 'projects/x/privacy.md': '---\ntitle: P\n---\nhi' })
  expect(one(files('["[mac app](https://x.dev/a)", "[privacy](x/privacy.md)"]'), '/projects/x').links).toEqual([
    { label: 'mac app', href: 'https://x.dev/a' }, { label: 'privacy', href: '/projects/x/privacy' }, { label: 'source', href: 'https://github.com/a/x' },
  ])
  expect(one(files('["[code](https://github.com/a/x)"]'), '/projects/x').links).toHaveLength(1)
  expect(() => loadContent(site(files('["mac app"]')))).toThrow('projects/x.md: link mac app must look like [name](address)')
})
test('sections are the second-level headings, as plain text', () => {
  const p = one({ 'projects/x.md': '---\ntitle: X\n---\n## how `it` *works* & why\n\n### detail\n\n## how `it` *works* & why' }, '/projects/x')
  expect(p.sections).toEqual([{ id: 'how-it-works--why', text: 'how it works & why' }, { id: 'how-it-works--why-1', text: 'how it works & why' }])
})
test('an image on its own line is a figure, inline images stay in the text', () => {
  const p = one({ 'blog/a.md': post('![a](../attachments/a.png)\n\ntext ![b](../attachments/a.png)'), 'attachments/a.png': '' }, '/blog/a')
  expect(p.html.match(/<figure>/g)).toHaveLength(1)
  expect(p.html).toContain('<p>text <img')
})
test('the real content is valid', () => {
  expect(loadContent('content').pages.length).toBeGreaterThan(0)
})
