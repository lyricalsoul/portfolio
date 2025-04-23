let lastRequest: { date: number; track: any } = { date: 0, track: {} };
const TTL = 30 * 1000; // 30 seconds

export const getNowPlaying = async () => {
  if (
      lastRequest.date &&
      (Date.now() - lastRequest.date) < TTL &&
      lastRequest.track
  ) {
    return Promise.resolve(lastRequest.track);
  }
  lastRequest.date = new Date().getTime();

  const path = `?method=user.getrecenttracks&user=blueslimee&api_key=${process.env.FM_API_KEY}&format=json`;
  return fetch(`http://ws.audioscrobbler.com/2.0/${path}`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
  })
      .then((res) => res.json())
      .then((a) => Promise.resolve(a.recenttracks.track[0]))
      .then((a) => {
        const payload = {
          title: a.name,
          artist: a.artist?.["#text"],
          album: a.album?.["#text"],
          url: a.url,
          cover: a.image?.[2]?.["#text"],
          nowPlaying: a?.["@attr"]?.nowplaying,
        };
        lastRequest.track = payload;
        return Promise.resolve(payload);
      });
};

export async function GET(request) {
  const data = await getNowPlaying();
  return Response.json(data);
}
