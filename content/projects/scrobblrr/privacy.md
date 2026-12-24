---
share: true
title: "Scrobblrr Privacy Policy"
summary: "How the Scrobblrr app collects, uses and shares your data"
redirects: ["/scrobblrr/privacy"]
---

Last updated: November 2, 2026

Scrobblrr (“Scrobblrr”, “the app”) is a Last.fm scrobbler for iOS and macOS, developed by Renan Martins (“the developer”). This policy describes the data the app handles. In summary: the developer maintains no user accounts, the app contains no advertising or tracking, and your data is neither sold nor shared with third parties.

## Information the app accesses

- **Playback information.** The app reads the currently playing track (title, artist, album and duration) from Apple Music, using the media permission you grant. On macOS, the app may also read the playback information of other applications.
- **Your Last.fm account.** You authenticate on Last.fm's own website; the app never receives your password. It receives a session key and your username, which are stored in your device's keychain.

## How your information is used and shared

- **Last.fm.** Tracks you play are submitted to Last.fm as scrobbles and now-playing updates, using your session key. Last.fm's [privacy policy](https://www.last.fm/legal/privacy) governs that data.
- **Musicorum services.** The app uses servers operated by the developer (`epistolares` and `ditto`) to display artist, album and track pages and to generate collages. Requests to these servers include your Last.fm username and the track, artist or album being queried. The app also sends your Last.fm session key to epistolares once, in order to create a key for the cross-device presence feature. This data is not used for any other purpose, and the servers do not build profiles of users. Responses may be cached for up to 30 days, without a username or other identifier attached.
- **Cross-device presence.** When enabled, the track you are playing is sent to the same servers so that your other devices can display it. It is retained only while it remains current.
- **Discord (macOS only).** If Discord is running, the track you are playing is displayed on your Discord profile through Discord's local rich presence connection. Nothing is sent to Discord unless the application is open and the feature is enabled.
- **iCloud.** Your correction rules and cached artist data are synchronized between your devices through your own private iCloud database, which the developer cannot access.
- **Apple Intelligence (macOS).** Automatic tag correction is performed entirely on your device using Apple's on-device model.

## Crash and diagnostic reports

The app uses [Sentry](https://sentry.io/privacy/) to receive crash reports and error logs. These contain technical information such as your device model, operating system version, app version and the app's activity at the time of the error. Reports of failed network requests may include the request address, which may contain your Last.fm username. Reports do not include your listening history and are used solely to diagnose and fix defects.

## Data stored on your device

Your settings and the queue of scrobbles awaiting submission are stored only on your device. Signing out removes your session from the keychain.

## What the app does not do

- It contains no advertising or analytics SDKs and does not track you across apps.
- It does not sell or share your data with third parties.
- It does not collect your name, email address, contacts or location.

## Your choices

You may revoke the app's access at any time through Last.fm's connected applications settings, and revoke the media permission in your system settings. Data cached by the Musicorum servers has no identifier attached; nevertheless, you may contact the developer with any request regarding your data. iCloud data can be deleted through your iCloud storage settings. The app is not intended for children under 13, as Last.fm requires its users to be at least 13 years of age.

## Changes to this policy

If this policy changes, the date above will be updated. The app is open source, and its behavior can be verified in [the source code](https://github.com/lyricalsoul/Scrobblrr).

## Contact

For questions or requests, please contact [hello@lyricalsoul.io](mailto:hello@lyricalsoul.io).
