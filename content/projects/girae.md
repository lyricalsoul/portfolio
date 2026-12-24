---
share: true
title: Giraê
summary: a multiplayer card-collecting game for telegram and discord, with more than 26 thousand cards
github: https://github.com/lyricalsoul/opengirae
links:
  - "[play on telegram](https://t.me/giraebot)"
  - "[website](https://girae.io)"
image: "[[girae-cards.jpg]]"
featured: true
order: 1
---

![the giraê arcade machine surrounded by cards](../attachments/girae-fliperama.jpg)

giraê is a card-collecting game that lives in your chat app. you spin, you get a card, and it could be anything: an ABBA member, an ESP32, Clippy, or Zé Gotinha. there are more than 26 thousand of them.

players have done over 2.8 million spins and 117 thousand trades so far.

- trade up to three cards at a time. nothing moves until both sides confirm
- collect enough copies of a card and you can swap its photo for a video
- bid on cards in auctions
- customize your profile with a color, a background, a sticker and a favorite card
- add a song and your profile becomes a video

![a giraê profile next to the card collection app](../attachments/girae-produto.jpg)

## how it works

the current version is a complete rewrite in TypeScript. the old one kept a lot of state in memory, which made it hard to scale. now each part is its own process, and they talk to each other through queues via BullMQ.

trades and other commands with several steps are durable workflows on DBOS. if a process restarts in the middle of a trade, the trade picks up where it stopped.

profiles, wishlists and trades are drawn by a separate service built on [lipslap](https://github.com/lyricalsoul/lipslap).

![giraê profiles in different colors](../attachments/girae-perfis.jpg)
