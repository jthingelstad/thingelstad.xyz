---
title: Sync
summary: 'A page that showed what each of Jamie’s systems held, how far behind each hop between them ran, and a receipt for the newest item of each kind, from October 26 to December 5, 2026.'
tagline: 'What each of Jamie’s systems held, and how far behind each hop ran.'
collection: Developer tools and systems
status: retired
url: https://github.com/jthingelstad/sync.thingelstad.xyz
started: '2026-10-26'
ended: '2026-12-05'
topics:
  - automation
  - open-web
sources:
  - kind: github
    repository: jthingelstad/sync.thingelstad.xyz
    role: implementation
connections:
  - to: weekly-thing
    label: follows the newest issue of
    detail: The Weekly Thing feed names the newest issue, and the page follows it to the Librarian, to Thingy, and to Linking Things, showing where it has arrived and where it has not.
    source: https://github.com/jthingelstad/sync.thingelstad.xyz/blob/main/data/flows.json
  - to: wt-builder
    label: watches the sends of
    detail: Every send WT Builder makes is a hop on the map, to the website, the email, the audio and the Librarian. WT Builder publishes no receipt of its own yet, so those hops are measured from what the next system down holds.
    source: https://github.com/jthingelstad/sync.thingelstad.xyz/blob/main/data/flows.json
  - to: jamie-thingelstad-blog
    label: follows the newest post of
    detail: The blog’s feed names the newest post, and the page checks that the Librarian has pulled it and that it has a card.
    source: https://github.com/jthingelstad/sync.thingelstad.xyz/blob/main/data/flows.json
  - to: another-thing
    label: follows the newest episode of
    detail: The podcast feed names the newest episode, and the page checks that the Librarian holds it and Thingy serves it.
    source: https://github.com/jthingelstad/sync.thingelstad.xyz/blob/main/data/flows.json
  - to: linking-things
    label: follows the newest link of
    detail: Linking Things says when a link was last saved and which issues it has joined, so the page can show the newest link reaching the Librarian and the newest issue reaching Linking Things.
    source: https://github.com/jthingelstad/sync.thingelstad.xyz/blob/main/data/flows.json
  - to: thingy
    label: checks what is served by
    detail: Each corpus the Librarian uploads carries the id of its newest item as metadata, and Thingy’s health check names the corpus versions it was deployed against. When the two agree, Thingy serves what the Librarian holds.
    source: https://github.com/jthingelstad/sync.thingelstad.xyz/blob/main/data/flows.json
  - to: cards
    label: checks the newest post’s card at
    detail: The newest post’s share image is fetched from Cards, so the page knows the card is being drawn.
    source: https://github.com/jthingelstad/sync.thingelstad.xyz/blob/main/data/flows.json
  - to: things-ive-built
    label: reads the activity feed of
    detail: The registry’s activity feed is one of the sources the Librarian pulls on a clock, and the page shows that hop beside the others.
    source: https://github.com/jthingelstad/sync.thingelstad.xyz/blob/main/data/flows.json
story:
  color: '#1a5eb6'
  introduction: Is the new issue in Thingy yet?
  engineering:
    - One AWS Lambda function on a half-hour EventBridge schedule reads a fact from each system and writes a scriptless HTML page, a status.json and a receipt per kind into a private S3 bucket that CloudFront serves.
    - It reads only what each system already publishes, such as feeds, the metadata on the Librarian’s corpus objects in S3, Thingy’s health check, and Linking Things’ `sync-fact.json`. Until December 5, 2026 it asked the Linking Things MCP server, which was retired that day. A system that publishes nothing shows as “no fact yet” rather than a guess.
    - The hops themselves are a contract, a shared flows file that names every hop, what it moves, what starts it, the lag to expect and how to verify it. The page vendors the file and never invents a hop of its own.
    - Each hop reads fresh, moving, late, held or unknown. A hop with no fact at its source is measured from the next system down and says so.
    - The map is drawn at deploy time with Pele, the same renderer that draws the connection diagrams on this site, and colored on each run by the worst status of the kinds a hop moves.
  stack:
    - Node
    - AWS Lambda
    - Amazon EventBridge Scheduler
    - Amazon S3
    - Amazon CloudFront
    - Pele
  source: https://github.com/jthingelstad/sync.thingelstad.xyz/blob/main/data/flows.json
  sourceLabel: The flows file
  related:
    - thingy
    - weekly-thing
    - linking-things
  started: Live from October 26 to December 5, 2026
  questions:
    - Was the newest Weekly Thing in Thingy yet?
    - Which hop between Jamie’s systems was running late?
    - What did each system hold?
artifacts:
  - file: sync-map.png
    title: The map, the first evening
    caption: Every hop between Jamie’s systems on October 26, 2026, colored by its state. Weekly Thing 354 had reached the Librarian and Thingy and had not reached Linking Things, the gap the page was built to show.
    date: '2026-10-26'
    source: https://github.com/jthingelstad/sync.thingelstad.xyz
  - file: sync-page.png
    title: The sync page
    caption: The page as it first went live, with its counts, the map, and the receipts for the newest issue, post, link, episode and audio edition.
    date: '2026-10-26'
    source: https://github.com/jthingelstad/sync.thingelstad.xyz
---

Jamie’s writing moves through a lot of systems. An issue of the Weekly Thing is written in WT Builder, sent to the website, the email and the podcast feed, pulled into the Librarian, served by Thingy, and joined to the links it carried in Linking Things. A blog post goes from Micro.blog to the Librarian and gets a card. Most of the time it all works. When it didn’t, the only way to know was to go and look. The question that started this was a simple one: is the new issue available in Thingy yet?

The first step was a map. A single shared file now names every hop between the systems, what moves across it, what starts it, how long it should take, and how to check that it arrived. The second step was this page, which reads a fact from each system every half hour and shows, for the newest item of each kind, who has it and who does not. The page is public because it holds only ids and times, never a reader.

The first thing it showed was a gap he already suspected. Linking Things learned which links an issue carried from a copy of the newsletter on his Mac, so Weekly Thing 354 had not joined its links. The page read that hop as late and left it that way until the hop itself was fixed. That was the point: the page showed the state and did not touch anything.

Why it exists, in his words:

> It’s an operational consistency issue. I have a number of projects that pull and share information between each other, and there’s an uneasiness about it. Have the blog posts reached Librarian so Ask Thingy has them? When I publish the newsletter, is it now visible on links.thingelstad.xyz? There’s a decent amount of data moving between my properties, so it’s a real problem, and Sync is how I understand it.
>
> [Jamie, question 41](https://thingelstad.xyz/interviews/session-6/#q41)

And why it looks the way it does: [“Sync could have had no personality, since it essentially tracks how information moves between my websites. Instead I gave it one: a fairy-tale-style map with buildings for the different properties and projects, and things moving between them.”](https://thingelstad.xyz/interviews/session-6/#q41)

Jamie retired Sync on December 5, 2026. By then Dagu ran his scheduled jobs on his Mac, and the dashboards and the morning digest he reads each day showed where a job or a hop had stalled, so the page no longer answered a question nothing else did. Its one working part, the import that saves each Feedbin star as a Pinboard bookmark and hands it to Linking Things, moved into Linking Things and runs as a Dagu job every half hour. The shared flows file stays as the map of how content moves between his systems.
