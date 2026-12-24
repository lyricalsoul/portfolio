---
share: false
title: Lipslap
summary: a 2D image and video generator written in rust, with direct bindings to skia
github: https://github.com/lyricalsoul/lipslap
image: "[[lipslap-viewer.png]]"
featured: true
order: 2
---

![the lipslap viewer showing a profile and how long each step took](../attachments/lipslap-viewer.png)

lipslap is a service that draws images. you send it the name of a theme and some data, and it sends back a picture or a video. it draws the profiles, wishlists and trades in [giraê](https://girae.io).

it's compatible with [ditto](https://github.com/musicorum-app/ditto), the image generator from musicorum, but it's written in rust and talks directly to skia instead of going through node.

- pictures in JPEG, PNG or WebP
- looping video themes, with or without a song
- animated themes that also work as still pictures
- names with emoji, stacked accents or invisible characters don't break the layout
- if a video fails or takes too long, you get the picture instead

## writing a theme

a theme loads what it needs, then returns a closure that draws it:

```rust
async fn draw(&self, _client: &reqwest::Client, _meta: &GenerateData) -> anyhow::Result<lipslap::Draw> {
    Ok(Box::new(move |canvas| {
        canvas.draw_color(color("#1e1b4b"), skia_safe::BlendMode::Src);
        let font = lipslap::fonts::fallback(48.0);
        canvas.draw_str("Hello, world!", (60.0, 220.0), &font, &paint(color("#f5f5f5")));
    }))
}
```

animations work the same way, but the closure also gets a moment of the loop, from 0 to 1, and runs once per frame.

there's a test viewer too. it shows each theme with sample data and how long every step took, which is how i find out what's slow.

![the list of theme previews in lipslap](../attachments/lipslap-dashboard.png)
