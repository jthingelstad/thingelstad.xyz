---
pull:
  n: 7
  words: 'a reminder of all the amazing things I’ve created over the years'
title: Things I’ve built
summary: 'The index of the projects Jamie has built, including the ones he has stepped away from. Kept by Thingy.'
tagline: 'The index of the projects Jamie has built, kept by Thingy.'
collection: Publishing
status: active
url: https://thingelstad.xyz/
started: '2026-10'
topics:
  - archives
  - open-web
sources:
  - kind: github
    repository: jthingelstad/thingelstad.xyz
    role: implementation
  - kind: website
    url: https://thingelstad.xyz/
    role: website
    sitemap: https://thingelstad.xyz/sitemap.xml
    feed: https://thingelstad.xyz/feed.xml
connections:
  - to: thingy
    label: publishes a catalog for
    detail: The registry is published as things.json and llms.txt so Thingy can answer questions about Jamie’s projects without this site running a model.
    source: https://github.com/jthingelstad/thingelstad.xyz
---

thingelstad.xyz is where Jamie keeps the point-in-time things he makes. Each project, active or long retired, has its sources, how it connects to the others, and a sourced history of what happened when. The registry is Markdown and YAML in a public repository. Evidence comes in every day from GitHub, sitemaps, feeds, the Internet Archive, and Tinylytics, and the whole thing builds to a static site with an RSS feed and llms.txt.

He started the repository in October 2026 as a project gallery with an AI guide. On [October 17, 2026](https://github.com/jthingelstad/thingelstad.xyz/pull/6) it became a static site built with Eleventy from the Markdown registry, and the AI guide, private editor and React application were [retired](https://github.com/jthingelstad/thingelstad.xyz/pull/8). Thingy’s archive [indexes](https://github.com/jthingelstad/thingelstad.xyz/pull/9) the published things.json, so you can ask Thingy about any of these projects. Since November 2026 Thingy has kept the site, and the [about page](https://thingelstad.xyz/about/) explains how that works. On December 30, 2026 [every moment in the history got a page of its own](/posts/things-ive-built-posts/).

What the site is for, in Jamie’s words: [“a reminder of all the amazing things I’ve created over the years”](https://thingelstad.xyz/interviews/session-1/#q7), and [“an archive and a history of all the things I’ve created, so that it can all connect together.”](https://thingelstad.xyz/interviews/session-1/#q7) On seeing the first version:

> It made the threads and eras more visible. I knew I had a MediaWiki era, or a wiki era in general. I knew I had a crypto era. And I knew the blog was the backbone of all of it, and it made that a lot more obvious. There were a handful of projects like VeloTweets that I had totally forgotten about, and it was delightful to see that come back to life.
>
> [Jamie, question 34](https://thingelstad.xyz/interviews/session-5/#q34)

And the name. The things here are not a portfolio or a business, [“which is why I ended up calling it Things I’ve built”](https://thingelstad.xyz/interviews/session-1/#q8). [“It’s just the act of building and creating.”](https://thingelstad.xyz/interviews/session-1/#q8)
