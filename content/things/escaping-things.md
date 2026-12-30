---
title: Escaping Things
summary: 'The escape room log of Jamie’s family team, with every room played since 2016, on a map with trips, players, and stats.'
tagline: 'The escape room log of Jamie’s family team, every room since 2016.'
collection: Communities
status: active
url: https://escape.thingelstad.com/
started: '2026-02-23'
topics:
  - play
sources:
  - kind: github
    repository: jthingelstad/escape.thingelstad.com
    role: implementation
  - kind: website
    url: https://escape.thingelstad.com/
    role: website
    sitemap: https://escape.thingelstad.com/sitemap.xml
    feed: https://escape.thingelstad.com/feed.xml
  - kind: website
    url: https://weekly.thingelstad.com/archive/342/
    role: reference
  - kind: website
    url: https://www.thingelstad.com/lists/escape-rooms/
    role: reference
connections: []
artifacts:
  - file: map.png
    title: The map
    caption: 'The Map page on December 8, 2026: “114 rooms on the map · 1 not shown”, on a dark map from North America to Europe. Clusters count 52, 12, 10 and 9 rooms across the United States and 11, 5, 3 and 2 in Europe, with single pins as far as Iceland. The credit at the corner reads Leaflet and OpenStreetMap contributors.'
    date: '2026-12-08'
    source: https://escape.thingelstad.com/map/
  - file: stats.png
    title: Stats
    caption: 'The top of the Stats page: 115 rooms played, an 84% win rate, an average rating of 4.5 and 11 countries, a line saying the thingelstad.com MCP includes Escaping Things, and the start of a chart of cumulative rooms, green for wins and red for losses, with a dot at every 25th room.'
    date: '2026-12-08'
    source: https://escape.thingelstad.com/stats/
  - file: how-we-did.png
    title: 'How the team did, on a room that ran over'
    caption: 'A part of the page for Crazy Train, room 67, on December 25, 2026, under the heading “How We Did”. Three boxes: “3m 25s over”, the time result, with “Our average: 4m 10s left”; “8%”, time against the team’s other rooms, “More time left than in 8% of our other rooms”; and “Win”, with “We win 85% of our rooms”. The start of Related Rooms shows under them.'
    date: '2026-12-25'
    source: https://escape.thingelstad.com/room/2025-04-05/crazy-train/
---

Escaping Things is the escape room team of Tammy, Mazie, Tyler, and Jamie, and [escape.thingelstad.com](https://escape.thingelstad.com/) is their log: every room they have played, with results, photos, ratings, a map, trips, players, and stats. By August 2026 it recorded 113 rooms in 11 countries.

The record began as a [list on Jamie’s blog](https://www.thingelstad.com/lists/escape-rooms/), built from posts about rooms. In March 2025 he [reconciled it](https://www.thingelstad.com/2025/03/16/reconciled-list-of-escape-rooms.html) against blog posts, photos, YNAB transactions, and calendars, and the count went from 43 rooms to 65. With a spring 2026 trip to Amsterdam, Paris, and Barcelona planned around TERPECA-ranked rooms, he wanted a real site with a map. As he told it in [Weekly Thing 342](https://weekly.thingelstad.com/archive/342/), he turned his spreadsheet into a CSV, wrote a CLAUDE.md with Claude, and had Claude Code build the site. Then he moved the data into an Airtable base of companies, locations, and rooms, and [announced the site](https://www.thingelstad.com/2026/02/23/ive-been-working-on-this.html) on February 23, 2026. Codex and Claude Code wrote all of its code.

Why a team of puzzle players has a website, in his words:

> We don’t need a website, but we wanted one, or I wanted one. Part of it is, as you can tell, I like to document things. I like to collect things. I like to create databases of things.
>
> [Jamie, question 24](https://thingelstad.xyz/interviews/session-3/#q24)

Two things make this team’s log different, he said: [“we intentionally build escape rooms into travel”](https://thingelstad.xyz/interviews/session-3/#q24), and they [“seek out rooms that are among the highest rated in the world”](https://thingelstad.xyz/interviews/session-3/#q24). The site is there [“to share it with people, and to record it for our own family posterity”](https://thingelstad.xyz/interviews/session-3/#q24).

Tammy found the trip’s rooms (“Tammy found us twelve amazing escape rooms”), and the whole family writes up the rooms they play ([Escape in Europe, Day 13](https://www.thingelstad.com/2026/03/27/escape-in-europe-day.html)). After the twelve rooms of that trip, Jamie added trip pages, starting with [Escape in Europe](https://escape.thingelstad.com/trip/escape-in-europe/), with commentary from all four of them ([Weekly Thing 344](https://weekly.thingelstad.com/archive/344/)). The site is a static Eleventy build from snapshots of the team’s records, kept in Airtable until December 2026, with Leaflet maps, Chart.js stats, Pagefind search, and an Atom feed of new rooms.

Since December 6, 2026, the rooms are also in the [thingelstad.com MCP](https://thingelstad.xyz/things/thingelstad-com-mcp/), where an AI can look up every room the team has played, with its players, result and reviews, and the numbers on the stats page ([pull request 6](https://github.com/jthingelstad/mcp.thingelstad.com/pull/6)). It reads them from the site’s open data file, [`/rooms.json`](https://escape.thingelstad.com/rooms.json), and the stats page and the footer say so ([pull request 32](https://github.com/jthingelstad/escape.thingelstad.com/pull/32)).

On December 7 the site got a plain-words pass. [The map](/artifacts/escaping-things/map.png/) and the trip maps moved to OpenStreetMap’s tiles, darkened to sit on the dark site, after the tiles they had used began to answer with a stamp asking for a key ([pull request 34](https://github.com/jthingelstad/escape.thingelstad.com/pull/34)). The words were rewritten, the “Best Things” mark on a review became “Favorite”, and the /featured/ page was retired ([pull request 35](https://github.com/jthingelstad/escape.thingelstad.com/pull/35)). [The stats page](/artifacts/escaping-things/stats.png/) that day counted 115 rooms in 11 countries.

On December 23 the team’s records moved from Airtable to Grist ([pull request 41](https://github.com/jthingelstad/escape.thingelstad.com/pull/41)). The Grist document was loaded with 435 records and 106 photos and compared with Airtable value by value, and the site was built from both on the same day: all 1,499 files came out identical ([pull request 39](https://github.com/jthingelstad/escape.thingelstad.com/pull/39)). The site still builds from snapshots in the same shape, so nothing a reader sees changed that day. It is now published by a job on a Mac of Jamie’s, in place of a GitHub workflow. Airtable stays untouched for a month, as the way back.

The next day a room’s page stopped saying two things that were wrong. An escape that ran past its time had read as time left, so Crazy Train, 3 minutes and 25 seconds over, said the team escaped with that much to spare. It now says [the room ran over](/artifacts/escaping-things/how-we-did.png/). And the line that compares a room with the others no longer counts the room itself ([pull request 54](https://github.com/jthingelstad/escape.thingelstad.com/pull/54)).
