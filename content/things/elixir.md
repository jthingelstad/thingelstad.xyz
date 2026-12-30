---
pull:
  n: 71
  words: 'The way that Strava is to workouts, Elixir is to Clash Royale.'
title: Elixir
summary: 'The missing social layer of Clash Royale: a place to follow friends and a clan, see how they play, and cheer them on.'
tagline: 'Follow friends and a clan in Clash Royale, see how they play, and cheer them on.'
collection: Games
status: active
url: https://elixir.poapkings.com/
started: '2026-09-03'
topics:
  - agents
  - mcp
  - play
sources:
  - kind: github
    repository: jthingelstad/elixir-mcp
    role: implementation
  - kind: website
    url: https://elixir.poapkings.com/
    role: website
    sitemap: https://elixir.poapkings.com/sitemap.xml
    feed: https://elixir.poapkings.com/feed.xml
connections:
  - to: elixir-mcp-discord
    label: provided recorded facts to
    detail: The configurable Discord agent got its game facts through Elixir MCP tools until it was retired in November 2026.
    source: https://github.com/jthingelstad/elixir-mcp-discord
  - to: elixir-clan
    label: includes
    detail: Clan management is a feature of the same Elixir platform and shares its recorded history, application, and runtime.
    source: https://elixir.poapkings.com/updates/2026-10-02-clan-is-part-of-elixir
  - to: poap-kings
    label: runs the clans of
    detail: POAP KINGS is the clan Elixir was first built for, and its leaders run it from Elixir’s Clan pages. The clan’s website read its roster from Elixir’s JSON API until November 13, 2026. It now links to Elixir and reads the game’s API itself.
    source: https://poapkings.com/elixir/
artifacts:
  - file: 'front-page-2026-10-20.jpg'
    title: 'The front page before the turn'
    caption: 'Elixir’s front page as captured on October 20, 2026, when it was a recorder: “Your Clash Royale, on the record,” with Console, Ladder and Clan across the top.'
    date: '2026-10-20'
  - file: clan-rules-update.png
    title: 'The update: Your clan’s Rules'
    caption: 'The update shipped on November 24, 2026: “Clan’s policy is now your clan’s Rules, and it’s much simpler.” Leaders answer six short questions in Run › Rules, everyone else gets a Rules tab, and how serious a clan is reads Chill, Steady or Hardcore.'
    date: '2026-11-24'
    source: https://elixir.poapkings.com/updates/2026-11-24-your-clan-s-rules
  - file: emails-update.png
    title: 'The update: Pick your emails'
    caption: 'The update shipped on November 26, 2026: friends by email come three ways, a Daily brief on yesterday, a Weekly recap after the Monday reset and a Season recap when a new season starts, each turned on in Settings › Emails.'
    date: '2026-11-26'
    source: https://elixir.poapkings.com/updates/2026-11-26-pick-your-emails-daily-weekly-and-season
  - file: updates-november-2026.png
    title: The Updates page
    caption: 'Elixir’s Updates page on December 1, 2026: “What changed, newest first.” The months at the left read November 2026, 261, October 2026, 217, and September 2026, 284. The newest entry, of Monday, November 30, is “Net trophies count real trophies only”.'
    date: '2026-12-01'
    source: https://elixir.poapkings.com/updates
  - file: your-2026-in-elixir.png
    title: Your 2026 in Elixir
    caption: 'The update of December 6, 2026, marked Shipped: “A player’s page has a 2026 tab: their year in Clash Royale, as Elixir recorded it.” Four lines follow: swipe or scroll through battles, game modes, badges, the deck played most and the cards given away; every card says since when; facts only, with no ratings, no rankings and no comparing players; and Share on the last card, for a link anyone can open.'
    date: '2026-12-08'
    source: https://elixir.poapkings.com/updates/2026-12-06-your-2026-in-elixir
story:
  color: '#8860d9'
  introduction: The game does the playing. Elixir is where friends see it.
  engineering:
    - Independent collectors fetch public game observations from machines with allowlisted IP addresses, sharing one rate budget.
    - One recorded history serves the browser application, a remote MCP server, and a versioned JSON API.
    - Everything cloud-side is serverless, with PostgreSQL, S3, and Lambda functions in one CloudFormation stack.
    - Home’s feed, player pages, Stats, and Clan are one application reading that one record, and following a player is what starts recording them.
  stack:
    - Eleventy
    - React
    - PostgreSQL
    - AWS Lambda
    - MCP
  source: https://elixir.poapkings.com/docs/architecture
  sourceLabel: Architecture
  related:
    - elixir-drop
    - elixir-mcp-discord
    - elixir-mcp-collector
    - poap-kings
  questions:
    - What does Elixir show me about my friends?
    - How does Elixir keep the history?
    - What grew out of Elixir Bot?
---

Elixir is where Clash Royale players keep up with each other. On Elixir a player follows friends and a clan, and [Home is one feed](https://elixir.poapkings.com/updates/2026-11-12-home-is-one-feed) of what they played: each sitting of battles with a small bar per battle, a new Arena or league, a battle someone chose to highlight. Any item can take [a cheer](https://elixir.poapkings.com/updates/2026-11-12-cheers-and-your-timeline-in-a-feed-reader), one of six, from Well played to Grind.

It was a record first, and the feed stands on it. The Clash Royale API gives a current snapshot and a short, rotating battle log of about 30 battles, and then it is gone. Elixir records observations continuously (battles, rosters, river races, and seasons), and following a player is what starts recording them.

Jamie built it by turning [Elixir Bot](https://github.com/jthingelstad/elixir-bot), the POAP KINGS clan agent, “upside-down.” Instead of one bot keeping its own database, the record became a service that any agent can use over MCP. He and Claude wrote the specification, then he put Claude Code in a loop. [Six hours later](https://www.thingelstad.com/2026/09/03/i-had-an-idea-to.html) there was a working system, and [Elixir MCP launched](https://elixir.poapkings.com/updates/2026-09-03-elixir-mcp-launches) on September 3, 2026. The next day the old bot’s archive was [replayed into the recorder](https://elixir.poapkings.com/updates/2026-09-04-four-months-of-history-imported), bringing battles back to mid-May.

What he did during the six hours: [“On each turn it would come back with a recommendation for what it thought was the most important thing to do, plus a secondary option. I would weigh in on what I felt the next most important thing was, then come back once it finished that loop.”](https://thingelstad.xyz/interviews/session-10/#q75) His verdict on the loop: [“It worked okay.”](https://thingelstad.xyz/interviews/session-10/#q75) What kept it at okay became a rule of his:

> That’s a principle I’ve developed for agentic software development. You can move very fast, so you need a clear idea of what you’re building. If you don’t have that, the speed means you can end up very off target very quickly, so staying diligent to the goal is really important.
>
> [Jamie, question 75](https://thingelstad.xyz/interviews/session-10/#q75)

The MCP endpoint carries its own documentation, and a feedback tool that an agent is told to use when it cannot answer a question or something does not work. [“On the other side, a coding agent watches that queue and makes whatever changes are needed to fulfill the request.”](https://thingelstad.xyz/interviews/session-9/#q70) He then built what he calls an Elixir gym, a set of tests an LLM runs against the endpoint: [“We fixed hundreds of bugs just by running that in a loop.”](https://thingelstad.xyz/interviews/session-9/#q70) The queue takes praise too, and it has had some.

> Two things surprised me. At one point Claude filed a message into the feedback queue, the agents on the other end picked it up, built it, and responded within about an hour, and Claude commented, “maintainer is fast.” I thought that was really humorous: Claude responding to how quickly what it filed got fixed. The other thing is that you can also send praise through the interface, and on a couple of occasions Claude has actually sent praise to the project for things it thinks it does really well.
>
> [Jamie, question 70](https://thingelstad.xyz/interviews/session-9/#q70)

For its first ten weeks Elixir was a recorder first, and this page said so. It called Elixir a service that records Clash Royale history and serves it to players, clans, and their AI agents over MCP, and introduced it this way: the game remembers the present, Elixir remembers what happened. Its [front page](/things/elixir/artifacts/front-page-2026-10-20.jpg) read “Your Clash Royale, on the record.” In the browser it was the Console for a player’s own history and the [Ladder](https://elixir.poapkings.com/updates/2026-10-01-ladder-your-season-read-back) for a season read back one mode at a time, and the POAP KINGS website drew its roster from Elixir’s JSON API. All of that is in the record’s history below, and none of it is taken out.

Today, in the browser, Elixir is Home, Find, a [page for every player](https://elixir.poapkings.com/docs/player-page), and Clan. A new account follows nobody, so Home starts with [people a player probably knows](https://elixir.poapkings.com/updates/2026-11-13-people-you-know-start-your-feed): clanmates, 2v2 teammates, and anyone they played a friendly battle with. [Find opens the same way](https://elixir.poapkings.com/updates/2026-11-13-find-opens-on-suggested), each name with a line on why it is there, and nobody is followed until the player says so. Stats, which [was Ladder](https://elixir.poapkings.com/updates/2026-11-12-you-with-stats-a-fuller-bell-and-a-simpler-way-in), keeps a player’s own season.

Clan management runs in the same application, and Elixir Drop signs its players in with Elixir. Reading Elixir [takes a free account](https://elixir.poapkings.com/updates/2026-11-11-elixir-is-for-members), and a battle link someone shares opens for anyone. A player’s own AI agent reads the same record over MCP. Collectors do all of the fetching, and for now Jamie runs every one of them. The [updates feed](https://elixir.poapkings.com/updates) records every user-visible change.

[Its Updates page](/artifacts/elixir/updates-november-2026.png/) keeps what changes, newest first. In the last week of November 2026, for people who connect an AI assistant, [/mcp became the one address](https://elixir.poapkings.com/updates/2026-11-23-one-mcp-address-and-it-is-yours), and it answers as the person who connects; clan agents and their own addresses are gone. [A clan’s policy became its Rules](/artifacts/elixir/clan-rules-update.png/): leaders answer six short questions, and everyone else gets a Rules tab with their own numbers beside each weekly goal. And [its emails come three ways](/artifacts/elixir/emails-update.png/), a Daily brief, a Weekly recap and a Season recap, each turned on or off by itself.

On December 6, 2026, a player’s page gained a 2026 tab, [their year in Clash Royale as Elixir recorded it](/artifacts/elixir/your-2026-in-elixir.png/): battles, game modes, badges, the deck played most and the cards given away. Every card says since when, and there are no ratings and no rankings. Share on the last card makes a link anyone can open, with a picture for a post. [A clan has its year too](https://elixir.poapkings.com/updates/2026-12-06-your-clan-s-2026-in-elixir), and [a leader can share it](https://elixir.poapkings.com/updates/2026-12-06-leaders-can-share-the-clan-s-year).

Elixir is also the thing Jamie named when asked about wrong turns. For a while he had pointed it at the play of the top 200 players in the game, and [“I realized that I had taken the wrong turn and turned the project into something that was no longer fun and about community”](https://thingelstad.xyz/interviews/session-1/#q3). Undoing it took days. It was not the only time: [“Elixir has gone off the rails a couple of times. The way I noticed is that it became very difficult to make changes in the code.”](https://thingelstad.xyz/interviews/session-10/#q73) The lesson he took from it:

> you really need to understand the vision of what you’re building and why you’re building it, so that you can realize, oh, this is a wrong turn, as soon as possible.
>
> [Jamie, question 3](https://thingelstad.xyz/interviews/session-1/#q3)

Where it was going, as he put it in November 2026:

> Right now I’m transitioning Elixir to what I believe is the right landing place: the missing social layer of Clash Royale. The way that Strava is to workouts, Elixir is to Clash Royale. We’ll see how that goes, and if it works, I think it will attract other users.
>
> [Jamie, question 71](https://thingelstad.xyz/interviews/session-9/#q71)

That is where it went. Within the week the Console and Ladder had folded into Home and their [old addresses were retired](https://elixir.poapkings.com/updates/2026-11-13-old-addresses-stopped-working), and on November 13, 2026, the front page [began saying it first](https://elixir.poapkings.com/updates/2026-11-13-elixir-says-what-it-is-first): Elixir is the missing social layer of Clash Royale.

How many users he would like: [“I would love to see a few hundred, maybe a thousand, Clash Royale players sign up and use it to keep up with what their friends are doing in Clash Royale.”](https://thingelstad.xyz/interviews/session-9/#q71)

He does not expect it to last the way the blog will: [“I’m sure 20 years from now, Elixir will be done and retired.”](https://thingelstad.xyz/interviews/session-5/#q35)
