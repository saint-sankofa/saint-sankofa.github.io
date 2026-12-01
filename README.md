# SIMPLY SANKOFA

Live at https://saint-sankofa.github.io — built with Jekyll on GitHub Pages.

Sections (set in `_data/sections.yml`): Journal (`journal`), Poetry (`poetry`), Spoken Word (`spoken-word`), Music (`music`), Academic (`academic`).

## Adding a post

Create a file in `_posts/` named `YYYY-MM-DD-title-with-dashes.md`:

```
---
layout: post
title: Title
categories: [poetry]        # journal, poetry, spoken-word, music, or academic
youtube: VIDEO_ID           # optional — embeds a YouTube video above the text
---
Text goes here. In Poetry posts, line breaks and stanza breaks are kept exactly as typed.
```

The YouTube ID is the part after `v=` or after `youtu.be/` in the link.
The Music page shows a thumbnail grid when every music post has a video; otherwise a list.
