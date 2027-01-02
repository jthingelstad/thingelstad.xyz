---
date: 2026-12-30
kind: development
title: 'Three pages outside the blog’s template'
summary: 'Tree Rings, One Horizon and Look Up are the blog’s first pages made whole and uploaded as files, not drawn by its theme. Jamie made all three from his phone, by voice.'
source: https://www.thingelstad.com/2026/12/30/breaking-out-of-the-template.html
things:
  - jamie-thingelstad-blog
  - cards
artifacts:
  - file: jamie-thingelstad-blog/tree-rings.jpg
    title: 'Tree Rings'
    caption: 'The picture of Tree Rings from Jamie’s post, cut to the tree. A cross-section of a trunk on black, with the months around it. Each ring is a year of the blog and each light is a post. July 4 is chosen, and a bright line runs from the center to the edge through every year’s posts on that day. The words at the foot say what it is: the blog as a tree. The part left out listed that day’s posts with their photos.'
    date: '2026-12-30'
    source: https://www.thingelstad.com/2026/12/30/breaking-out-of-the-template.html
  - file: jamie-thingelstad-blog/one-horizon.jpg
    title: 'One Horizon'
    caption: 'The picture of One Horizon from Jamie’s post. Thirty-eight narrow strips stand side by side, each cut from a photo of water and sky, sunsets, gray days and blue ones, and every horizon sits on the same line across the page. The title stands below them.'
    date: '2026-12-30'
    source: https://www.thingelstad.com/2026/12/30/breaking-out-of-the-template.html
  - file: jamie-thingelstad-blog/look-up.jpg
    title: 'Look Up'
    caption: 'The picture of Look Up from Jamie’s post. A photo taken looking straight up into a tree, turned into a kaleidoscope: six trunks meet in a star at the center, with leaves and blue sky between them. A button reads “Back to the photo”, and the line below names the post, “Look up.”, from May 24, 2026.'
    date: '2026-12-30'
    source: https://www.thingelstad.com/2026/12/30/breaking-out-of-the-template.html
  - file: cards/tree-rings-card.jpg
    title: 'The card for Tree Rings'
    caption: 'The card at /www/rings.png, fetched on January 1, 2027. “Tree Rings” in white on black, with the page’s one line about rings and lights under it and the tree behind, one day lit. The foot reads Jamie Thingelstad, Blog and thingelstad.com. It is the first card for a page of the blog that is not a post.'
    date: '2026-12-30'
    source: https://cards.thingelstad.com/www/rings.png
---

Every page of the blog had come from its theme: a post, a list of posts, a page in the same frame. In the last week of December micro.blog’s MCP server gained a tool that uploads a file to a fixed address on a blog, so an agent can put a page there that the theme never touches. Jamie and Claude made three.

## Tree Rings

[Tree Rings](https://www.thingelstad.com/rings/) grew from On This Day. Each ring is a year of the blog and each light is a post. Choosing a day shows what was posted on it in every year.

![](tree-rings.jpg)

## One Horizon and Look Up

[One Horizon](https://www.thingelstad.com/horizon/) takes his photos of water and sky and sets them side by side with the horizons lined up. A strip opens the whole photo and the post it came from. [Look Up](https://www.thingelstad.com/lookup/) turns the photos he takes looking straight up into a kaleidoscope that turns under a finger.

![](one-horizon.jpg)
![](look-up.jpg)

## What it took

Jamie made all three from his phone in voice mode, talking through each idea and each change. Testing found that micro.blog first rebuilds a blog with only some years of its posts and finishes a few minutes later, which showed Tree Rings with most of its lights missing. Tree Rings now notices missing posts and fills them in from a saved copy, and On This Day keeps its last complete version until the full rebuild is done.

The card maker learned the new kind of page the same day: a page of the blog that is not a post gets a card when its own `og:image` names one, starting with Tree Rings ([the pull request](https://github.com/jthingelstad/cards.thingelstad.com/pull/29)).
