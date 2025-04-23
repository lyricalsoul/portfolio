import { BlogPosts } from "app/components/posts";
import { PlayingAnimation } from "./components/playing";
import Image from "next/image";
import {getNowPlaying} from "./api/playing/route";
import { NowPlaying } from "./components/playing-card";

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
