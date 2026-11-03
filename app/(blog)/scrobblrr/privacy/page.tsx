import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "scrobblrr privacy policy",
  description: "what the scrobblrr app does and doesn't do with your data",
};

const h2 = "mt-8 mb-3 text-lg font-semibold tracking-tighter";
const link =
  "underline decoration-neutral-400 dark:decoration-neutral-600 underline-offset-2";

export default function ScrobblrrPrivacy() {
  return (
    <section>
      <h1 className="mb-2 text-2xl font-semibold tracking-tighter">
        scrobblrr privacy policy
      </h1>
      <p className="mb-6 text-neutral-600 dark:text-neutral-400">
        last updated november 2, 2026
      </p>

      <p className="mb-4">
        scrobblr (“scrobblrr”, “the app”) is a last.fm scrobbler for iOS and
        macOS, made by renan martins. this page explains what data the app
        handles. the short version: there are no accounts on my side, no ads,
        no tracking, and i don't sell or share your data.
      </p>

      <h2 className={h2}>what the app reads</h2>
      <ul className="list-disc pl-6 mb-4 space-y-1">
        <li>
          <b>what you're playing.</b> the app reads the currently playing
          track (title, artist, album, duration) from apple music, using the
          media permission you grant it. on macOS it can also read what other
          apps are playing.
        </li>
        <li>
          <b>your last.fm account.</b> you sign in on last.fm's own website.
          the app never sees your password. it receives a session key and your
          username, which are stored in your device's keychain.
        </li>
      </ul>

      <h2 className={h2}>where your data goes</h2>
      <ul className="list-disc pl-6 mb-4 space-y-1">
        <li>
          <b>last.fm.</b> the tracks you play are sent to last.fm as
          scrobbles and now-playing updates, using your session key. last.fm's{" "}
          <a href="https://www.last.fm/legal/privacy" className={link}>
            privacy policy
          </a>{" "}
          applies to that data.
        </li>
        <li>
          <b>musicorum services.</b> the app uses servers i run (
          <code>epistolares</code> and <code>ditto</code>) to show artist,
          album and track pages and to generate collages. these requests
          include your last.fm username and the track, artist or album being
          looked up. the app also sends your last.fm session key to
          epistolares once, to create a key for the cross-device presence
          feature. i don't use this data for anything else, and the servers
          don't build profiles of you. responses may be cached for up to 30
          days, with no username or other identifier attached.
        </li>
        <li>
          <b>cross-device presence.</b> when enabled, the track you're
          playing is sent to the same servers so your other devices can show
          it. it is only kept while it's current.
        </li>
        <li>
          <b>discord (macOS only).</b> if discord is running, the track you
          are playing is shown on your discord profile through discord's
          local rich presence connection. nothing is sent to discord unless
          you have it open and enabled.
        </li>
        <li>
          <b>icloud.</b> your correction rules and cached artist data sync
          between your devices through your own private icloud database. i
          can't see it.
        </li>
        <li>
          <b>apple intelligence (macOS).</b> automatic tag fixing runs
          entirely on your device with apple's on-device model.
        </li>
      </ul>

      <h2 className={h2}>crash and diagnostic reports</h2>
      <p className="mb-4">
        the app uses{" "}
        <a href="https://sentry.io/privacy/" className={link}>
          sentry
        </a>{" "}
        to receive crash reports and error logs. these contain technical
        information such as your device model, OS version, app version and what
        the app was doing when something went wrong. failed network request
        reports can include the request address, which may contain your last.fm
        username. they do not include your listening history, and they are
        only used to fix bugs.
      </p>

      <h2 className={h2}>what stays on your device</h2>
      <p className="mb-4">
        your settings and the queue of scrobbles waiting to be sent are stored
        only on your device. signing out removes your session from the
        keychain.
      </p>

      <h2 className={h2}>what i don't do</h2>
      <ul className="list-disc pl-6 mb-4 space-y-1">
        <li>no advertising, no analytics SDKs, no tracking across apps</li>
        <li>no selling or sharing your data with third parties</li>
        <li>no collection of your name, email, contacts or location</li>
      </ul>

      <h2 className={h2}>your choices</h2>
      <p className="mb-4">
        you can revoke the app's access at any time in last.fm's connected
        applications settings, and revoke the media permission in system
        settings. anything the musicorum servers cache has no identifier
        attached, but you can email me with any request. icloud data can be deleted from your icloud storage
        settings. children under 13 shouldn't use the app, since last.fm
        itself requires users to be at least 13.
      </p>

      <h2 className={h2}>changes</h2>
      <p className="mb-4">
        if this policy changes, i'll update the date above. the app is open
        source, so you can also check what it does in{" "}
        <a href="https://github.com/lyricalsoul/Scrobblrr" className={link}>
          the code
        </a>
        .
      </p>

      <h2 className={h2}>contact</h2>
      <p className="mb-4">
        questions or requests:{" "}
        <a href="mailto:hello@lyricalsoul.io" className={link}>
          hello@lyricalsoul.io
        </a>
      </p>
    </section>
  );
}
