export type Track = { title: string; artist: string; album: string; cover: string; nowPlaying: boolean }

/** Never throws: the site has to load when last.fm doesn't. One failed answer is tried again. */
export async function fetchTrack(get: (url: string, init: RequestInit) => Promise<Response> = fetch): Promise<Track | null> {
  const query = new URLSearchParams({ method: 'user.getrecenttracks', user: 'blueslimee', limit: '1', format: 'json', api_key: process.env.FM_API_KEY ?? '' })
  for (let attempt = 1; attempt <= 2; attempt++) {
    try {
      const res = await get(`https://ws.audioscrobbler.com/2.0/?${query}`, { signal: AbortSignal.timeout(2000) })
      const body = await res.json()
      if (!body.recenttracks) throw new Error(`error ${body.error}: ${body.message}`)
      const track = [body.recenttracks.track].flat()[0]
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
    } catch (e) {
      console.warn(`last.fm failed (try ${attempt} of 2):`, (e as Error).message)
    }
  }
  return null
}

/**
 * Between two songs last.fm reports nothing playing and an older song on top, so a song stays up for a minute after it was
 * last seen playing. If last.fm goes down, the last known song stays up as "last played".
 */
export function bridgeGaps() {
  let playing: { at: number; track: Track } | undefined
  let last: Track | null = null
  return (track: Track | null, now: number) => {
    if (track?.nowPlaying) playing = { at: now, track }
    if (track) last = track
    if (playing && now - playing.at < 60_000) return playing.track
    return track ?? (last && { ...last, nowPlaying: false })
  }
}

// one answer shared by every visitor; a failure is only kept long enough not to hammer last.fm
const bridge = bridgeGaps()
let cached: { until: number; track: Promise<Track | null> } | undefined
export function getNowPlaying() {
  if (!cached || Date.now() > cached.until) {
    const entry = { until: Date.now() + 9_000, track: fetchTrack().then((track) => {
      if (!track) entry.until = Date.now() + 1_000
      return bridge(track, Date.now())
    }) }
    cached = entry
  }
  return cached.track
}
