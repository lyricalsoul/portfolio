# lyricalsoul.io

My website, built with SvelteKit. I write posts and project pages in Obsidian, and
[Enveloppe](https://github.com/Enveloppe/obsidian-enveloppe) pushes them to `content/` as Markdown. Its settings are in
`docs/obsidian/enveloppe-settings.json`.

```sh
bun install
bun run dev      # http://localhost:5793
bun run test     # checks the notes in content/ too
bun run check
bun run build && bun run start
```

The album cover needs a last.fm API key, set as `FM_API_KEY` in `.env`.

Pushing to `main` builds a Docker image and redeploys the site on Dokploy.

## Notes

URLs follow the folders: `content/projects/scrobblrr/privacy.md` becomes `/projects/scrobblrr/privacy`.

| Property | |
| --- | --- |
| `share` | Enveloppe only publishes notes with this on |
| `title` | required |
| `date` | `YYYY-MM-DD`, required for posts |
| `summary` | optional |
| `image` | optional, written as `[[file.png]]` |
| `hidden` | publishes the note but leaves it out of the lists |
| `redirects` | old paths that lead here, like `/scrobblrr` |
| `links` | links under the title, one per line: `[mac app](https://…)` |

Projects also take `url`, `github`, `featured` and `order`. If the note has no text, the project links straight to `url`.
`github` adds a "source" link.

The build fails on missing images, dead links between notes, bad dates and clashing redirects.

Don't move `static/scrobblrr/appcast.xml`. Installed copies of Scrobblrr check that address for updates.

## Icons

Each project has three files in `icons/`, named after its note: the Icon Composer source (`girae.icon`), the icon for the
lists (`girae.png`), and a 64px copy that the project page draws as dots (`girae-64.png`). To export them again:

```sh
"/Applications/Xcode.app/Contents/Applications/Icon Composer.app/Contents/Executables/ictool" icons/girae.icon \
  --export-image --output-file icons/girae.png --platform macOS --rendition Default --width 128 --height 128 --scale 1
sips -z 64 64 icons/girae.png --out icons/girae-64.png
```

## Design

`src/lib/staff.ts` draws the five staff lines. Colors and text styles are in `src/app.css`, and the site follows the
visitor's light or dark setting. Home shows the 2 newest posts and up to 4 projects marked `featured`.
