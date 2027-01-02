---
title: Proof of a Person
summary: 'Jamie’s POAP time capsule, 2021 to 2026, built from the archive he captured after the protocol wound down.'
tagline: 'Jamie’s POAP time capsule, 2021 to 2026.'
collection: Art & archives
status: active
url: https://poap.thingelstad.xyz/
started: '2026-10-17'
topics:
  - poap
  - crypto
  - archives
sources:
  - kind: github
    repository: jthingelstad/poap.thingelstad.xyz
    role: implementation
  - kind: github
    repository: jthingelstad/poap-archive
    role: archive
  - kind: website
    url: https://poap.thingelstad.xyz/
    role: website
    sitemap: https://poap.thingelstad.xyz/sitemap-index.xml
connections:
  - to: poap2rss
    label: tells the story of
    detail: The capsule’s writing traces POAP2RSS back to Jamie’s 2023 POAP Wishlist, where he asked POAP for RSS feeds. “RSS never came from POAP, so Jamie built it.”
    source: https://poap.thingelstad.xyz/
  - to: 612-poap-challenge
    label: preserves
    detail: The 612 POAP Challenge drops are one of the series on the capsule’s Issued page, and the archive keeps a mirror of the challenge site.
    source: https://poap.thingelstad.xyz/issued/
artifacts:
  - file: home-2027-01-01.png
    title: 'The home page'
    caption: 'The whole home page on January 1, 2027. Under the four letters and “Proof of a Person” are the numbers: 259 tokens collected, 130 from other people’s drops, 130 drops issued, 2,072 tokens minted from them, 639 people who collected one, and 376 invitations never minted. Then six chapters, a year each from 2021 to 2026, the six parts of the capsule, and five pieces of Jamie’s writing with a line on each.'
    date: '2027-01-01'
    source: https://poap.thingelstad.xyz/
  - file: timeline-2027-01-01.png
    title: 'The timeline, six years'
    caption: 'The timeline’s first page on January 1, 2027. It says how each year reads: collected tokens on the left, the drops Jamie made on the right, and his writing and POAP the company down the middle. Six cards follow, from 2021, “Getting hooked”, to 2026, “The last rally”, each with its counts and a line from his posts.'
    date: '2027-01-01'
    source: https://poap.thingelstad.xyz/timeline/
  - file: what-jamie-told-poap-2027-01-01.png
    title: 'What Jamie told POAP'
    caption: 'The top of the advice page on January 1, 2027, a table of what Jamie suggested to POAP from 2021 to 2025 beside what came of it. The first six rows: city treasure hunts, which POAP and Jamie both ran; organizing as a DAO, no; a way to invalidate a farmed event; RSS feeds of claims, which Jamie built as POAP2RSS; webhooks; and events signed by the issuer’s wallet.'
    date: '2027-01-01'
    source: https://poap.thingelstad.xyz/writing/advice/
---

POAP went into maintenance mode in March 2026 and wound down that summer. On October 17, 2026 Jamie captured his whole POAP life into a public [archive](https://github.com/jthingelstad/poap-archive): every token he collected, every drop he created, the people who minted them, and the posts and Weekly Thing sections he wrote about POAP from 2021 on. The tokens themselves stay on the Gnosis chain. The archive keeps the records and artwork that lived on POAP’s own services, which would otherwise be gone.

[Proof of a Person](https://poap.thingelstad.xyz/) is the time capsule he built from that archive and published the same day. It counts 259 tokens collected, from the ENS 4th Anniversary vote on June 7, 2021 to an airport rally stop at Seattle-Tacoma in July 2026, and 130 drops issued, which 639 people minted. Each year from 2021 to 2026 is a chapter headed by a line from his own posts. The pages show the timeline as two sides, what he collected and what he made for other people, with a network of the people who hold his drops, his writing about POAP, and a short history of the company.

The site is a static Astro build from a JSON export of the archive. Drop artwork is served from a copy he took from POAP’s asset host while it was still up.

What POAP had been for him, in his words:

> It allowed me to assert that I did a thing without relying on any company or other independent arbiter to host and own that data. Instead, that data lived on the blockchain, which really delivered the promise of blockchain technology. … It became something I truly cherished.
>
> [Jamie, question 15](https://thingelstad.xyz/interviews/session-2/#q15)

His reading of the end: [“POAP was kind of doomed, I think, in part because crypto has never answered the onboarding problem.”](https://thingelstad.xyz/interviews/session-2/#q15) He counts the capsule, with the nnxyz Rooms, as a new kind of thing: [“I expect there will be more of those, because it’s a new lever”](https://thingelstad.xyz/interviews/session-5/#q35).
