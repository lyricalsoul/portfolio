import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "scrobblrr support",
  description: "need help with scrobblrr? here's where to find me",
};

const h2 = "mt-8 mb-3 text-lg font-semibold tracking-tighter";
const link =
  "underline decoration-neutral-400 dark:decoration-neutral-600 underline-offset-2";

export default function ScrobblrrSupport() {
  return (
    <section>
      <h1 className="mb-2 text-2xl font-semibold tracking-tighter">
        scrobblrr support
      </h1>
      <p className="mb-6 text-neutral-600 dark:text-neutral-400">
        something broken, confusing or missing? let me know.
      </p>

      <h2 className={h2}>telegram group</h2>
      <p className="mb-4">
        the fastest way to get help is the support group:{" "}
        <a href="https://t.me/lastgramsupport" className={link}>
          @lastgramsupport
        </a>
        .
      </p>

      <h2 className={h2}>email</h2>
      <p className="mb-4">
        you can also write to me at{" "}
        <a href="mailto:hello@lyricalsoul.io" className={link}>
          hello@lyricalsoul.io
        </a>
        . if something's not working, it helps to include your device, os
        version and app version.
      </p>

      <h2 className={h2}>privacy</h2>
      <p className="mb-4">
        curious what the app does with your data? read the{" "}
        <a href="/scrobblrr/privacy" className={link}>
          privacy policy
        </a>
        .
      </p>
    </section>
  );
}
