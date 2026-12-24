export type Track = { title: string; artist: string; album: string; cover: string; nowPlaying: boolean }

/** Never throws: the site has to load when last.fm doesn't. */
export async function fetchTrack(get: (url: string, init: RequestInit) => Promise<Response> = fetch): Promise<Track | null> {
  try {
    const query = new URLSearchParams({ method: 'user.getrecenttracks', user: 'blueslimee', limit: '1', format: 'json', api_key: process.env.FM_API_KEY ?? '' })
    const res = await get(`https://ws.audioscrobbler.com/2.0/?${query}`, { signal: AbortSignal.timeout(3000) })
    const track = [(await res.json()).recenttracks?.track].flat()[0]
    if (!track?.name) return null
    // 64px on purpose: each pixel becomes one dot. The hash is last.fm's grey star, its way of saying "no cover"
    const cover: string = track.image?.[1]?.['#text'] ?? ''
    return {
      title: track.name,
      artist: track.artist?.['#text'] ?? '',
      album: track.album?.['#text'] ?? '',
      cover: cover.includes('2a96cbd8b46e442fc41c2b86b821562f') ? '' : cover,
      nowPlaying: track['@attr']?.nowplaying === 'true',
    }
  } catch {
    return null
  }
}

let cached: { at: number; track: Promise<Track | null> } | undefined
export function getNowPlaying() {
  if (!cached || Date.now() - cached.at > 30_000) cached = { at: Date.now(), track: fetchTrack() }
  return cached.track
}
