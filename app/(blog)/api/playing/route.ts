export async function GET() {
  const path = `?method=user.getrecenttracks&user=blueslimee&api_key=${process.env.FM_API_KEY}&format=json`;
  const res = await fetch(`http://ws.audioscrobbler.com/2.0/${path}`, {
    next: { revalidate: 30 },
  });
  const a = (await res.json()).recenttracks?.track?.[0];
  if (!a) return Response.json(null);
  return Response.json({
    title: a.name,
    artist: a.artist?.["#text"],
    album: a.album?.["#text"],
    url: a.url,
    cover: a.image?.[2]?.["#text"],
    nowPlaying: a?.["@attr"]?.nowplaying,
  });
}
