# SIMPLY SANKOFA

Live at https://simplysankofa.com (also https://saint-sankofa.github.io) — built with Jekyll on GitHub Pages.

Sections (set in `_data/sections.yml`): Journal (`journal`), Poetry (`poetry`), Spoken Word (`spoken-word`), Music (`music`), My Social Media (`social`).

## Adding a post

Create a file in `_posts/` named `YYYY-MM-DD-title-with-dashes.md`:

```
---
layout: post
title: Title
categories: [poetry]        # journal, poetry, spoken-word, music, or social
youtube: VIDEO_ID           # optional — embeds a YouTube video above the text
---
Text goes here. In Poetry posts, line breaks and stanza breaks are kept exactly as typed.
```

The YouTube ID is the part after `v=` or after `youtu.be/` in the link.
The Music page shows a thumbnail grid when every music post has a video; otherwise a list.

Posts in My Social Media show vertical (9:16) video, for YouTube Shorts / reels. Add `vertical: true` to any other post to do the same, or `vertical: false` to make a social post widescreen.

Every post gets a comment box (FastComments) automatically. Add `comments: false` to a post to leave it off.

## Adding a News article

Create `_posts/news/YYYY-MM-DD-title-with-dashes.md`. Layout, category and web address (`/news/title-with-dashes/`) are set for you.

```
---
title: Headline
subtitle: Optional line under the headline
description: One or two sentences shown on the News page
image: /assets/img/news/picture.webp
image_alt: What the picture shows
---
The article. Use ## for section headings.
```

The News menu link appears once there is at least one article. To announce it on the home page, add an entry to `_data/announcements.yml` with `link: /news/title-with-dashes/` and `link_text: "Read the full story"`.
