import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "scrobblrr",
  description: "a lightweight last.fm scrobbler for macOS and iOS",
};

export default function Scrobblrr() {
  return (
    <section>
      <h1 className="mb-8 text-2xl font-semibold tracking-tighter">
        scrobblrr
      </h1>
      <Image
        src="/scrobblrr/haha.png"
        alt="scrobblrr screenshot"
        width={1926}
        height={1186}
        className="rounded-lg mb-4"
      />
      <p className="mb-4">
        a lightweight last.fm scrobbler for macOS and iOS. tracks what you're
        listening, broadcasts it to discord, and allows you to browse your
        scrobbles by generating collages or seeing your top tracks, albums, and artists.
      </p>
      <ul className=" list-disc pl-6 mb-4 text-neutral-800 dark:text-neutral-200">
        <li>discord rich presence on macOS</li>
        <li>fast updates to last.fm</li>
        <li>powered by musicorum services</li>
        <li>updates itself on macOS</li>
        <li>automatically fixes tags on both iOS and macOS</li>
        <li>background scrobbling on iOS 🙏</li>
        <li>cross-device sync (play on iOS, see it on macOS)</li>
        <li>101% open source</li>
      </ul>
      <p className="mb-4">
        <a
          href="https://github.com/lyricalsoul/Scrobblrr/releases/"
          className="underline decoration-neutral-400 dark:decoration-neutral-600 underline-offset-2"
        >
          download for macOS
        </a>
        {" · "}
        <a
          href="https://apps.apple.com/app/scrobblrr/id6781907875"
          className="underline decoration-neutral-400 dark:decoration-neutral-600 underline-offset-2"
        >
          download for iOS on the App Store
        </a>
        {" · "}
        <a
          href="https://github.com/lyricalsoul/Scrobblrr"
          className="underline decoration-neutral-400 dark:decoration-neutral-600 underline-offset-2"
        >
          source
        </a>
        {" · "}
        <a
          href="/scrobblrr/privacy"
          className="underline decoration-neutral-400 dark:decoration-neutral-600 underline-offset-2"
        >
          privacy
        </a>
      </p>
    </section>
  );
}
