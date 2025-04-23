import { BlogPosts } from "app/components/posts";
import { PlayingAnimation } from "./components/playing";
import Image from "next/image";
import { NowPlaying } from "./components/playing-card";

let lastRequest: { date: number; track: any } = { date: 0, track: {} };
const getNowPlaying = async () => {
  if (
    lastRequest.date &&
    Date.now() - lastRequest.date < TTL &&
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

export default async function Page() {
  const dob = new Date("2006-08-24");
  const today = new Date();
  const track = await getNowPlaying();

  let age = today.getFullYear() - dob.getFullYear();
  const monthDiff = today.getMonth() - dob.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < dob.getDate())) {
    age--;
  }

  return (
    <section>
      <h1 className="mb-8 text-2xl font-semibold tracking-tighter">
        renan martins
      </h1>
      <p className="mb-4">
        {`hey there. my name is renan, i am ${age} years old, brazilian, currently living in maine.
          i am a computer science & physics major at bowdoin college.
          i also work at an agricultural software company, tarken.
          my passions include music, technology, nuclear physics, and being around nature.
          when i am not doing any of those, i am probably at
          `}
        <a href="https://wbor.org">WBOR</a>.
      </p>
      <div className="mb-4">
        <NowPlaying initialTrack={track} />
      </div>
      <div className="my-8">
        <BlogPosts />
      </div>
    </section>
  );
}
