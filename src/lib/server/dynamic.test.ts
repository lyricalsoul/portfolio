import { expect, test } from 'bun:test'
import type { Page } from './content'
import { rss, sitemap } from './feeds'
import { bridgeGaps, fetchTrack } from './lastfm'

const reply = (body: unknown) => async () => Response.json(body)

test('last.fm problems never throw', async () => {
  expect(await fetchTrack(async () => { throw new Error('down') })).toBeNull()
  expect(await fetchTrack(async () => new Response('<html>502'))).toBeNull()
  expect(await fetchTrack(reply({ error: 10 }))).toBeNull()
  expect(await fetchTrack(reply({ recenttracks: { track: [] } }))).toBeNull()
})
test('a track without cover or album still works, and a lone track may not be a list', async () => {
  expect(await fetchTrack(reply({ recenttracks: { track: { name: 'Xtal', artist: { '#text': 'Aphex Twin' }, '@attr': { nowplaying: 'true' } } } })))
    .toEqual({ title: 'Xtal', artist: 'Aphex Twin', album: '', cover: '', nowPlaying: true })
})
test('covers use the 64px size, and the last.fm placeholder counts as no cover', async () => {
  const cover = async (hash: string) => (await fetchTrack(reply({ recenttracks: { track: [{ name: 'a', image: ['34s', '64s', '174s'].map((s) => ({ '#text': `https://img/${s}/${hash}.png` })) }] } })))?.cover
  expect(await cover('abc')).toBe('https://img/64s/abc.png')
  expect(await cover('2a96cbd8b46e442fc41c2b86b821562f')).toBe('')
})
test('the gap between two songs keeps showing the first one, until it has clearly stopped', () => {
  const song = (title: string, nowPlaying: boolean) => ({ title, artist: '', album: '', cover: '', nowPlaying })
  const [a, older, b] = [song('a', true), song('older', false), song('b', true)]
  const show = bridgeGaps()
  expect(show(older, 0)).toBe(older)
  expect(show(a, 10_000)).toBe(a)
  expect(show(older, 20_000)).toBe(a)
  expect(show(null, 30_000)).toBe(a)
  expect(show(b, 40_000)).toBe(b)
  expect(show(older, 99_000)).toBe(b)
  expect(show(older, 101_000)).toBe(older)
})
test('one failed answer is tried again', async () => {
  const good = { recenttracks: { track: [{ name: 'Xtal' }] } }
  for (const bad of [() => { throw new Error('down') }, () => new Response('<html>502', { status: 502 }), () => Response.json({ error: 8, message: 'try again' })]) {
    let calls = 0
    expect((await fetchTrack(async () => (calls++ ? Response.json(good) : bad())))?.title).toBe('Xtal')
    expect(calls).toBe(2)
  }
})
test('when last.fm stays down, the last known song is kept as last played', () => {
  const show = bridgeGaps()
  const song = { title: 'a', artist: '', album: '', cover: '', nowPlaying: true }
  expect(show(null, 0)).toBeNull()
  show(song, 1_000)
  expect(show(null, 90_000)).toEqual({ ...song, nowPlaying: false })
})
test('feeds escape text; the sitemap skips unlisted pages', () => {
  const page = (p: Partial<Page>) => ({ hasBody: true, hidden: false, date: '2026-07-15', ...p }) as Page
  expect(rss([page({ path: '/blog/a', title: 'R&D <3', summary: 'a & b' })])).toContain('<title>R&amp;D &lt;3</title>')
  const map = sitemap([page({ path: '/blog/a' }), page({ path: '/blog/secret', hidden: true })])
  expect(map).toContain('https://lyricalsoul.io/blog/a<')
  expect(map).not.toContain('secret')
})
