---
title: Airport POAP Rally
summary: 'A Micro.blog site that posted, in near real time, every claim at the 100 airports of POAP’s Airport POAP Rally 2026.'
collection: Games
status: retired
url: https://web.archive.org/web/20260515161915/https://airport.poaprally.com/
started: '2025-12-26'
topics:
  - poap
  - crypto
  - automation
sources:
  - kind: website
    url: https://www.thingelstad.com/2025/12/26/airport-poap-rally-website.html
    role: reference
  - kind: website
    url: https://web.archive.org/web/20260515161915/https://airport.poaprally.com/
    role: archive
  - kind: website
    url: https://web.archive.org/web/20260606234656/https://www.poapchallenge.com/
    role: archive
connections:
  - to: poap2rss
    label: posted its claims through
    detail: The site pulled claims for all 100 airports from POAP2RSS feeds, merged with rssrssrssrss, and published them through Micro.blog’s feed import.
    source: https://www.thingelstad.com/2025/12/26/airport-poap-rally-website.html
  - kind: lineage
    to: flight-path
    label: led to
    detail: Flight Path, built two months later on the same poaprally.com domain, drew its globe from a CSV of rally airports and drop IDs that Jamie already had from “another project I had done.”
    source: https://weekly.thingelstad.com/archive/342/
---

In December 2025 POAP announced the [Airport POAP Rally 2026](https://collections.poap.xyz/collections/airport-poap-rally-2026/26246), a year of location POAPs at 100 airports around the world. Jamie [set up a site to track it](https://www.thingelstad.com/2025/12/26/airport-poap-rally-website.html) at airport.poaprally.com. The rally was POAP’s. The tracker was his. What he saw in POAP, he said later, was [“a completely non-economic use case of crypto”](https://thingelstad.xyz/interviews/session-2/#q15).

He built it the same way as the [612 POAP Challenge](https://web.archive.org/web/20260414151915/https://612.poapchallenge.com/) feed: POAP2RSS feeds for every airport, merged with rssrssrssrss and imported into Micro.blog, so each claim became a post like “POAP 7586561 claimed by noah.savedsouls.eth at I passed through Minneapolis-Saint Paul International Airport (MSP) in 2026.” The posts were syndicated to @poapchallenge on Mastodon and @poapchallenge.com on Bluesky, and he planned rally updates on r/POAP. [Weekly Thing 337](https://weekly.thingelstad.com/archive/337/) pointed readers to “Follow the Rally.”

The 612 challenge had also led him to set up [POAP Challenge](https://web.archive.org/web/20260606234656/https://www.poapchallenge.com/) at poapchallenge.com, meant to host “a challenge or two a year,” and to register poaprally.com. Two months later he built Flight Path on the same domain, a globe of the same rally from his own CSV of airports and drop IDs. Of following the claims as they came in, he said: [“I remember seeing my own and our family’s when we traveled, which was super fun. I also remember seeing the claims from Patricio, who founded POAP, and Isabel, the CEO.”](https://thingelstad.xyz/interviews/session-7/#q53) The rest of that answer describes Flight Path’s globe, and is quoted on its page.

The tracker read live claims, so it could not outlive POAP. The last copy in the Internet Archive is from [May 2026](https://web.archive.org/web/20260515161915/https://airport.poaprally.com/), and the host no longer answers.
