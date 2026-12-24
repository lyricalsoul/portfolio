# lyricalsoul.io

SvelteKit site. Posts and projects are Markdown files in `content/`, published from Obsidian with
[Enveloppe](https://github.com/Enveloppe/obsidian-enveloppe) (settings: `docs/obsidian/enveloppe-settings.json`).

```sh
bun install
bun run dev      # http://localhost:5793, reads FM_API_KEY from .env
bun run test     # also validates everything in content/
bun run check
bun run build && bun run start
```

## Notes

A file's path is its URL: `content/projects/scrobblrr/privacy.md` is `/projects/scrobblrr/privacy`.

| Property | |
| --- | --- |
| `share` | must be on for Enveloppe to publish the note; `Website/drafts` is never published |
| `title` | required |
| `date` | `YYYY-MM-DD`, required for posts |
| `summary`, `image` | optional; `image` is `[[file.png]]` |
| `hidden` | published, but not listed anywhere |
| `redirects` | old paths that should lead here, e.g. `/scrobblrr` |
| `links` | the links under the title, one per line: `[mac app](https://…)` |
| `url`, `github`, `featured`, `order` | projects only; a project without text links straight to `url`, and `github` becomes the "source" link |

Missing images, dead links between notes, bad dates and clashing redirects fail the build.
`static/scrobblrr/appcast.xml` is Scrobblrr's update feed: its address must not change.

Project icons live in `icons/`: `<project>.icon` is the Icon Composer source and `<project>.png` is what the site shows,
matched by the note's file name. `<project>-64.png` is the same icon at 64 px, drawn as dots on the project's page. To render one again:

```sh
"/Applications/Xcode.app/Contents/Applications/Icon Composer.app/Contents/Executables/ictool" icons/girae.icon \
  --export-image --output-file icons/girae.png --platform macOS --rendition Default --width 128 --height 128 --scale 1
sips -z 64 64 icons/girae.png --out icons/girae-64.png
```

## Design

The five staff lines are drawn in `src/lib/staff.ts`. They tangle around the album (home) or the project's icon, then become
the rules between projects or run down the margin into the footer. Home shows the 2 newest posts and up to 4 `featured` projects.
Colors and text styles are in `src/app.css`; light or black follows the visitor's device. The design page is `src/routes/design`,
with its pictures in `static/design`.
