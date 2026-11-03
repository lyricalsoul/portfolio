import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Scrobblrr Privacy Policy",
  description: "How the Scrobblrr app collects, uses and shares your data",
};

const h2 = "mt-8 mb-3 text-lg font-semibold tracking-tighter";
const link =
  "underline decoration-neutral-400 dark:decoration-neutral-600 underline-offset-2";

export default function ScrobblrrPrivacy() {
  return (
    <section>
      <h1 className="mb-2 text-2xl font-semibold tracking-tighter">
        Scrobblrr Privacy Policy
      </h1>
      <p className="mb-6 text-neutral-600 dark:text-neutral-400">
        Last updated: November 2, 2026
      </p>

      <p className="mb-4">
        Scrobblrr (“Scrobblrr”, “the app”) is a Last.fm scrobbler for iOS and
        macOS, developed by Renan Martins (“the developer”). This policy
        describes the data the app handles. In summary: the developer
        maintains no user accounts, the app contains no advertising or
        tracking, and your data is neither sold nor shared with third parties.
      </p>

      <h2 className={h2}>Information the app accesses</h2>
      <ul className="list-disc pl-6 mb-4 space-y-1">
        <li>
          <b>Playback information.</b> The app reads the currently playing
          track (title, artist, album and duration) from Apple Music, using the
          media permission you grant. On macOS, the app may also read the
          playback information of other applications.
        </li>
        <li>
          <b>Your Last.fm account.</b> You authenticate on Last.fm's own
          website; the app never receives your password. It receives a session
          key and your username, which are stored in your device's keychain.
        </li>
      </ul>

      <h2 className={h2}>How your information is used and shared</h2>
      <ul className="list-disc pl-6 mb-4 space-y-1">
        <li>
          <b>Last.fm.</b> Tracks you play are submitted to Last.fm as
          scrobbles and now-playing updates, using your session key.
          Last.fm's{" "}
          <a href="https://www.last.fm/legal/privacy" className={link}>
            privacy policy
          </a>{" "}
          governs that data.
        </li>
        <li>
          <b>Musicorum services.</b> The app uses servers operated by the
          developer (<code>epistolares</code> and <code>ditto</code>) to
          display artist, album and track pages and to generate collages.
          Requests to these servers include your Last.fm username and the
          track, artist or album being queried. The app also sends your
          Last.fm session key to epistolares once, in order to create a key for
          the cross-device presence feature. This data is not used for any
          other purpose, and the servers do not build profiles of users.
          Responses may be cached for up to 30 days, without a username or
          other identifier attached.
        </li>
        <li>
          <b>Cross-device presence.</b> When enabled, the track you are
          playing is sent to the same servers so that your other devices can
          display it. It is retained only while it remains current.
        </li>
        <li>
          <b>Discord (macOS only).</b> If Discord is running, the track you are
          playing is displayed on your Discord profile through Discord's local
          rich presence connection. Nothing is sent to Discord unless the
          application is open and the feature is enabled.
        </li>
        <li>
          <b>iCloud.</b> Your correction rules and cached artist data are
          synchronized between your devices through your own private iCloud
          database, which the developer cannot access.
        </li>
        <li>
          <b>Apple Intelligence (macOS).</b> Automatic tag correction is
          performed entirely on your device using Apple's on-device model.
        </li>
      </ul>

      <h2 className={h2}>Crash and diagnostic reports</h2>
      <p className="mb-4">
        The app uses{" "}
        <a href="https://sentry.io/privacy/" className={link}>
          Sentry
        </a>{" "}
        to receive crash reports and error logs. These contain technical
        information such as your device model, operating system version, app
        version and the app's activity at the time of the error. Reports of
        failed network requests may include the request address, which may
        contain your Last.fm username. Reports do not include your listening
        history and are used solely to diagnose and fix defects.
      </p>

      <h2 className={h2}>Data stored on your device</h2>
      <p className="mb-4">
        Your settings and the queue of scrobbles awaiting submission are stored
        only on your device. Signing out removes your session from the
        keychain.
      </p>

      <h2 className={h2}>What the app does not do</h2>
      <ul className="list-disc pl-6 mb-4 space-y-1">
        <li>
          It contains no advertising or analytics SDKs and does not track you
          across apps.
        </li>
        <li>It does not sell or share your data with third parties.</li>
        <li>
          It does not collect your name, email address, contacts or location.
        </li>
      </ul>

      <h2 className={h2}>Your choices</h2>
      <p className="mb-4">
        You may revoke the app's access at any time through Last.fm's
        connected applications settings, and revoke the media permission in
        your system settings. Data cached by the Musicorum servers has no
        identifier attached; nevertheless, you may contact the developer with
        any request regarding your data. iCloud data can be deleted through
        your iCloud storage settings. The app is not intended for children
        under 13, as Last.fm requires its users to be at least 13 years of
        age.
      </p>

      <h2 className={h2}>Changes to this policy</h2>
      <p className="mb-4">
        If this policy changes, the date above will be updated. The app is open
        source, and its behavior can be verified in{" "}
        <a href="https://github.com/lyricalsoul/Scrobblrr" className={link}>
          the source code
        </a>
        .
      </p>

      <h2 className={h2}>Contact</h2>
      <p className="mb-4">
        For questions or requests, please contact{" "}
        <a href="mailto:hello@lyricalsoul.io" className={link}>
          hello@lyricalsoul.io
        </a>
        .
      </p>
    </section>
  );
}
