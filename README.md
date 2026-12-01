# SIMPLY SANKOFA

Live at https://saint-sankofa.github.io — built with Jekyll on GitHub Pages.

## Adding a poem

Create a file in `_posts/` named `YYYY-MM-DD-title-with-dashes.md`:

```
---
layout: post
title: Title of the Poem
categories: [poems]
---
First line
second line — line breaks are kept exactly as typed

New stanza after a blank line
```

## Adding a video

Upload to YouTube, copy the ID from the link (the part after `v=` or after `youtu.be/`), and create a post:

```
---
layout: post
title: Title of the Piece
categories: [videos]
youtube: VIDEO_ID
---
Optional notes or the text of the poem.
```

A post can be both: use `categories: [poems]` with a `youtube:` line to show the video above the poem's text.
