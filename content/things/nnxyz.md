---
pull:
  n: 23
  words: 'I felt like his work had a lot of emotion and movement and feeling, and I felt like it told a story.'
title: The nnxyz Rooms
summary: 'An online gallery of Jamie’s nnxyz and Scrimshaw collection, hung in 30 rooms, where each Nifty Ink drawing replays stroke by stroke. Since November 25, 2026, the rooms can be walked through in a virtual visit.'
tagline: 'Jamie’s nnxyz and Scrimshaw collection, hung in 30 rooms.'
collection: Art & archives
status: active
url: https://nnxyz.thingelstad.xyz/
started: '2026-10'
topics:
  - crypto
  - archives
gadget:
  title: One drawing, stroke by stroke
  summary: One Nifty Ink drawing from the gallery, replayed stroke by stroke in the order it was drawn, with its title, its room and a link to its page there.
sources:
  - kind: github
    repository: jthingelstad/nnxyz
    role: implementation
  - kind: website
    url: https://nnxyz.thingelstad.xyz/
    role: website
    sitemap: https://nnxyz.thingelstad.xyz/sitemap-index.xml
connections: []
story:
  color: '#8062a8'
  introduction: Art Jamie collected, hung with room to look closely.
  engineering:
    - Static artwork pages are built from a structured collection catalog.
    - Native SVG and archived stroke data let visitors inspect and replay how a drawing was made.
    - Curatorial readings and related works are saved ahead of time, so exploring needs no live model call.
    - The virtual visit draws the rooms with WebGL, and its room directory works without it.
  stack:
    - Astro
    - TypeScript
    - SVG
    - AWS
  source: https://github.com/jthingelstad/nnxyz
  related: []
  questions:
    - How does the gallery replay a drawing?
    - Show me other archive projects.
artifacts:
  - file: virtual-visit.png
    title: 'The virtual visit, floor 1'
    caption: 'The gallery hall on Floor 01 of the virtual visit on December 1, 2026: an arched timber ceiling, a plaque that reads “Abstract: Bands, Bars and Washes” with Enter room, a Floor plan button and the controls for walking.'
    date: '2026-12-01'
    source: https://nnxyz.thingelstad.xyz/visit/
  - file: map.png
    title: The map
    caption: 'The Map page on December 8, 2026: “The collection as one building on three floors.” A drawing of the third floor shows New Nifty on the Block in three parts, each room with its name and its count of works. The key beside it lists Faces, New Nifty on the Block, Rawblocks, Abstract, Other nnxyz, Scrimshaw and After Nifty Ink, each with its floor, rooms and works.'
    date: '2026-12-08'
    source: https://nnxyz.thingelstad.xyz/map/
  - file: faces.png
    title: Faces
    caption: 'The Faces page: “One hundred and thirty-four faces, drawn between October 2021 and July 2022.” The text says its six rooms are hung by what the faces are made of, from heads built from boxes to box heads with their eyes crossed out.'
    date: '2026-12-08'
    source: https://nnxyz.thingelstad.xyz/collections/nifty-faces/
---

The nnxyz Rooms is a gallery of the art Jamie collected from nnxyz, an artist on Nifty Ink, a free drawing board on the xDai chain that kept every stroke. As the gallery’s [story of the collector](https://nnxyz.thingelstad.xyz/story/the-collector/) tells it, he found Nifty Ink in March 2022, bought his first nnxyz drawing, Nifty Faces #109, on April 14, 2022, and kept buying until he held four complete series. Along with 646 nnxyz works the gallery holds 26 by Scrimshaw.

The works hang in 30 rooms across six collections, each with room texts, artwork labels, and its own audio tour, and a [map](https://nnxyz.thingelstad.xyz/map/) shows the collection as [one building on three floors](/artifacts/nnxyz/map.png/). Because Nifty Ink recorded every stroke, each drawing is rebuilt as a native vector image that you can enlarge, download, or replay exactly as it was drawn. Story pages cover [Nifty Ink](https://nnxyz.thingelstad.xyz/story/nifty-ink/), which Austin Griffith opened in the summer of 2020 and where nnxyz arrived in October 2021, along with the collector, Jamie’s fan art, the artist’s project, the year 2022, and the artist’s own words.

[Faces](/artifacts/nnxyz/faces.png/), on the second floor, holds 134 of the drawings in six rooms, hung by what the faces are made of.

Since November 25, 2026, the rooms are also a place to walk through. [The virtual visit](/artifacts/nnxyz/virtual-visit.png/), at [/visit/](https://nnxyz.thingelstad.xyz/visit/), makes a museum of the gallery’s 30 rooms and 672 artworks, entered from the gallery’s navigation, from a room or from a single artwork ([the pull request](https://github.com/jthingelstad/nnxyz/pull/46)). Drawing controls sit on wall plaques, several works can replay at once, and the room directory works without WebGL. Jamie, that day: “When I first created the site I intentionally went away from this kind of view. I decided to try it and I liked the experience a lot more than I was expecting. It is nice to see the pieces next to each other.” ([his post](https://www.thingelstad.com/2026/11/25/i-added-a-virtual-visit.html)).

The collector’s introduction on the front page is Jamie’s. The [About page](https://nnxyz.thingelstad.xyz/about/) says the rest of the gallery text is unsigned, written from the works, their archived records, the public ledgers, and the artist’s posts. He built the site in October 2026 with Astro, from the archived drawings and their on-chain records.

Why this art got a museum, in his words:

> I felt like his work had a lot of emotion and movement and feeling, and I felt like it told a story. That’s why I bought the collections when I had the opportunity, and why I collected the pieces.
>
> [Jamie, question 23](https://thingelstad.xyz/interviews/session-3/#q23)

Buying on Nifty Ink was, for a family that buys art at art fairs, [“the crypto version of what we always do at art fairs”](https://thingelstad.xyz/interviews/session-3/#q23). And the museum is for him first: [“Even if nobody else came, the fact that I can now visit that museum and explore the art is really valuable to me”](https://thingelstad.xyz/interviews/session-3/#q23). He counts it, with Proof of a Person, as [“a new class of thing, an activity I did, with a capstone I created that will just exist in perpetuity”](https://thingelstad.xyz/interviews/session-5/#q35).
