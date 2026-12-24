---
share: true
title: "Lab"
summary: "unlisted scratch project, reachable directly but not shown in any listing"
hidden: true
---

This page is unlisted: it won't show up on `/projects` or the homepage's
featured section, but it's a real route and can be linked to directly.

## Why it exists

Sometimes a project is worth having a page for before it's ready to be
listed publicly — a work-in-progress, something shared with a specific
person, or an old project kept around for the link but not the spotlight.

![lab screenshot](../attachments/haha.png)

## Status

| Milestone | Status |
| --- | --- |
| Prototype | done |
| Public listing | not yet |

## Notes

Inline code like `hidden: 'true'` renders in a pill, and fenced code blocks
get syntax highlighting:

```ts
export function getProjects() {
  return getMDXData(path.join(process.cwd(), "app", "projects", "posts"));
}
```

> A blockquote, for pulling out a quote or a callout — same treatment as
> the rest of the [blog](/blog) content, since both go through
> [`CustomMDX`](https://github.com/lyricalsoul/portfolio/blob/main/app/components/mdx.tsx).

Ordered steps work too:

1. write the `.mdx` file in `app/projects/posts/`
2. set `hidden: 'true'` if it shouldn't be listed
3. link to it directly whenever you need to

---

That's the full set of elements available to project pages: headings,
paragraphs, links, lists, images, tables, code, and blockquotes.
