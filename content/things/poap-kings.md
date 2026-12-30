---
pull:
  n: 63
  words: 'I thought it would be fun to build a real clan, one that actually works to compete and go up the ladder.'
title: POAP KINGS
summary: 'The website of POAP KINGS, the Clash Royale clan of Jamie’s family, with its roster, its data and how to join. The clan’s season standings are on Elixir.'
tagline: 'The Clash Royale clan of Jamie’s family: roster, data, and how to join.'
collection: Games
status: active
url: https://poapkings.com/
started: '2026-02'
topics:
  - poap
  - crypto
  - play
sources:
  - kind: github
    repository: jthingelstad/poapkings.com
    role: implementation
  - kind: website
    url: https://poapkings.com/
    role: website
    sitemap: https://poapkings.com/sitemap.xml
connections:
  - to: elixir-drop
    label: runs
    detail: POAP KINGS runs Elixir Drop, its card-recognition and elixir-cost training game.
    source: https://poapkings.com/elixir-drop/
artifacts:
  - file: home.png
    title: The front page
    caption: 'The top of poapkings.com on December 25, 2026. “POAP KINGS” in heavy white letters on deep purple, under the clan tag #J2RGCRVG, with the line “A Clash Royale clan built on active, positive play — and a roster deep enough to prove it.” Beside it a card, “Proof by numbers, Roster snapshot”: 130,541 clan trophies across all 42 members, 12,236 average trophies, 5,216 donations a week and 203,936 career wins. Two buttons read See the roster and Explore the data, and a line says the data was updated that day from the Clash Royale API.'
    date: '2026-12-25'
    source: https://poapkings.com/
  - file: season-standings.png
    title: 'The clan remembers who showed up.'
    caption: 'A panel of the front page, labelled Season standings. “The clan remembers who showed up.” Under it: “Recognition is earned from completed season data—not vibes, favorites, or a provisional leaderboard. Standings and honors are on our clan page on Elixir.” A gold link reads “See the standings on Elixir”.'
    date: '2026-12-25'
    source: https://poapkings.com/
  - file: why-join.png
    title: Not just another clan
    caption: 'Six numbered reasons to join, in two rows of three: Proof, not hype; Structure you can see; Real, clan-funded rewards; Generosity is the flex; We build our own tools; Veteran, drama-free culture. The second says Elder is earned through wars, ranked and donations, reviewed every war week. The fifth says the clan built Elixir and Elixir Drop.'
    date: '2026-12-25'
    source: https://poapkings.com/
  - file: powered-by-elixir.png
    title: Powered by Elixir
    caption: 'A purple panel of the front page with Elixir’s mark, a bottle of purple elixir under a gold crown. “We built the platform our clan runs on.” Three cards name Elixir, to follow friends and cheer them on, Clan, for standing, Elder and leader actions, and Elixir Drop, the free card-cost trainer. Two buttons read Visit Elixir and How our clan uses it.'
    date: '2026-12-25'
    source: https://poapkings.com/
---

POAP KINGS (#J2RGCRVG) is the Clash Royale clan Jamie started in early 2026 with his son Tyler and Tyler’s cousin Levi. He had [taken up the game](https://www.thingelstad.com/2025/09/27/after-following-tyler-to-pokmon.html) in September 2025 as a total newcomer, trying one of Tyler’s favorite games. In the [clan’s own words](https://poapkings.com/faq/), Raquaza and King Levy had cycled through clans that never quite fit, so the family built the clan it wanted: structure, recognition, and something lasting to show for the grind. Jamie claimed the [POAP KINGS Founder](https://www.thingelstad.com/2026/02/05/poap-at-poap-kings-founder.html) POAP on February 5, 2026, and by July the clan had [reached 50 members](https://www.thingelstad.com/2026/07/26/i-made-this-fun-slab.html) for the first time.

How he came to the game, in his words:

> Then I started looking at it a little, and, funny enough, I had decided that I didn’t have enough things I did on the internet that were just fun. A lot of what I do is build stuff, blog, and write the newsletter. I thought I should have some things online that aren’t about creating, just experiencing. I knew Tyler was really into Clash, and I thought it would be a fun thing for us to do together. So I created a profile and asked him to be my coach, and he coached me up really well.
>
> [Jamie, question 63](https://thingelstad.xyz/interviews/session-9/#q63)

The clan came a couple of months later. [“I thought it would be fun to build a real clan, one that actually works to compete and go up the ladder.”](https://thingelstad.xyz/interviews/session-9/#q63) Tyler was in, and said to ask Levi: [“That was the origin of POAP KINGS.”](https://thingelstad.xyz/interviews/session-9/#q63) From the start they wanted written rules, [“so people knew what was needed to be promoted to elder, rather than basing every decision on vibes”](https://thingelstad.xyz/interviews/session-9/#q68).

The name comes from POAP. The clan started out publishing POAP collectibles for seasons and milestones. When the POAP company and product stopped operating, the clan kept the name and the meaning it had taken on inside the clan, “Proof of Arena Push.”

Jamie asked Codex to [build the website](https://weekly.thingelstad.com/archive/342/) from the notes the three founders had kept, and it was live fast. Claude Code did much of the later work, design included. In April 2026 a new blog feature had made the design “unruly,” so he pointed Claude Design at the repository and it produced the current look ([Weekly Thing 345](https://weekly.thingelstad.com/archive/345/)). Asked how he decides which agent gets which job, he said that now [“by far most of the coding is done by Claude and most of the design by Claude Design, but Codex is very active reviewing every single pull request”](https://thingelstad.xyz/interviews/session-10/#q74). It grew into an Eleventy site on GitHub Pages with a sortable roster, an interactive data page, member guidance, season recognition, and pages for the clan’s sister clans, Ship It! and Elixir Kings. The roster and war data come from Elixir’s JSON API, and the site promotes the tools the clan built: Elixir and Elixir Drop.

On December 24, 2026, the site was brought in line with the clan as it is now ([the pull request](https://github.com/jthingelstad/poapkings.com/pull/132)). The sister clans were shut down, so their pages, the navigation’s Clans link and the front page’s section on them are gone, and /clans/ leads to [the front page](/artifacts/poap-kings/home.png/). The clan runs on the Elixir app, not the Discord agent that came before it, and the band about Elixir says so: [“We built the platform our clan runs on.”](/artifacts/poap-kings/powered-by-elixir.png/) Season standings and honors moved to the clan’s page on Elixir, and the site’s Recognition page [points there](/artifacts/poap-kings/season-standings.png/), keeping its data through Season 135 as an archive ([the pull request](https://github.com/jthingelstad/poapkings.com/pull/134)). The Elder rules on the Members page were corrected to the clan’s own: Clan Wars count for 70 percent, ranked play for 15 and donations for 15 ([the pull request](https://github.com/jthingelstad/poapkings.com/pull/135)). The sign-up form for the roster came off the Setup page, since the roster is built from the game’s own data ([the pull request](https://github.com/jthingelstad/poapkings.com/pull/133)). The front page keeps [its six reasons to join](/artifacts/poap-kings/why-join.png/).
