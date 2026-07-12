import Link from "next/link";
import { BlogPosts } from "app/components/posts";
import { NowPlaying } from "../components/playing-card";
import ProjectCard from "app/components/project-card";
import { getProjects } from "./projects/utils";

const getNowPlaying = async () => {
  const path = `?method=user.getrecenttracks&user=blueslimee&api_key=${process.env.FM_API_KEY}&format=json`;
  const res = await fetch(`http://ws.audioscrobbler.com/2.0/${path}`, {
    cache: "no-store",
  });
  const a = (await res.json()).recenttracks?.track?.[0];
  if (!a) return null;
  return {
    title: a.name,
    artist: a.artist?.["#text"],
    album: a.album?.["#text"],
    url: a.url,
    cover: a.image?.[2]?.["#text"],
    nowPlaying: a?.["@attr"]?.nowplaying,
  };
};

export default async function Page() {
  const dob = new Date("2006-08-01");
  const today = new Date();
  const track = await getNowPlaying();
  const featuredProjects = getProjects().filter(
    (p) => p.metadata.featured === "true",
  );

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
          i am a computer science & music major at bowdoin college.
          my passions include IDM, macOS internals, telecommunications, analyzing weird operating systems, and being in nature.
          when i am not doing any of those, i am probably coding some project.
          `}
      </p>
      {track &&
      <div className="mb-4">
        <NowPlaying initialTrack={track} />
      </div>}
      {featuredProjects.length > 0 && (
        <div className="my-8">
          <div className="flex items-baseline justify-between mb-4">
            <h2 className="text-lg font-medium tracking-tight">
              featured projects
            </h2>
            <Link
              href="/projects"
              className="text-sm text-neutral-600 dark:text-neutral-400 hover:text-neutral-800 dark:hover:text-neutral-200"
            >
              see all →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {featuredProjects.map((project) => (
              <ProjectCard
                key={project.slug}
                title={project.metadata.title}
                summary={project.metadata.summary}
                url={project.metadata.url}
                image={project.metadata.image}
              />
            ))}
          </div>
        </div>
      )}
      <div className="my-8">
        <BlogPosts />
      </div>
    </section>
  );
}
