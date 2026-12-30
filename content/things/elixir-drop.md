---
pull:
  n: 69
  words: 'I’ve never made a game.'
title: Elixir Drop
summary: 'A free browser game from POAP KINGS for learning Clash Royale cards and their elixir costs, in six fast game modes.'
tagline: 'A free browser game for learning Clash Royale cards and their elixir costs.'
collection: Games
status: active
url: https://drop.poapkings.com/
started: '2026-06-13'
topics:
  - play
sources:
  - kind: github
    repository: jthingelstad/drop.poapkings.com
    role: implementation
  - kind: website
    url: https://drop.poapkings.com/
    role: website
    sitemap: https://drop.poapkings.com/sitemap.xml
    feed: https://drop.poapkings.com/feed.xml
connections:
  - to: elixir
    label: signs players in with
    detail: Drop players sign in with their Elixir account. Until November 2026 Drop also read its season clock from Elixir. It keeps the clock itself now, and sign-in is all it asks.
    source: https://elixir.poapkings.com/docs/sign-in-with-elixir
story:
  color: '#6a4fc4'
  introduction: See a card, name its cost, get quicker.
  engineering:
    - Six modes train one skill, from unranked Practice to the 15-card Surge sprint.
    - Ranked online games deal from a signed server challenge drawn from the complete card catalog.
    - Seasonal leaderboards follow the Clan Wars clock, and a Fair Play review checks leading results without treating an automated signal as a verdict.
    - A Preact browser app served from S3 behind CloudFront, with a Lambda API and DynamoDB.
  stack:
    - Preact
    - TypeScript
    - AWS Lambda
    - DynamoDB
  source: https://drop.poapkings.com/updates/
  sourceLabel: Drop updates
  related:
    - elixir
    - poap-kings
  questions:
    - What are the six ways to play?
    - How do Drop’s seasons and leaderboards work?
artifacts:
  - file: game-modes-2026-06-13.md
    title: 'The first game modes, on paper'
    caption: 'The chapter on game modes from the specification Elixir Drop was first built from. Practice comes first, “prove the core interaction is fun before timing it”. Surge is 15 cards against the clock, with two seconds added for a wrong answer and the card kept until it is right.'
    date: '2026-06-13'
    source: https://github.com/jthingelstad/drop.poapkings.com/blob/e99cf880305213bb1584cd8d0a9069bdae64793c/SPEC.md
  - file: games-2026-06-14.md
    title: 'Seven games, a day later'
    caption: 'The list of games on the second day, seven of them, Blitz, Focus and Deck Budget among them, none of which is in the game now. Ideas follow, such as Make Ten and Price Is Right, and one lesson: “Decks must look real.”'
    date: '2026-06-14'
    source: https://github.com/jthingelstad/drop.poapkings.com/blob/3e12da5701313621ee248e109658e72d87c2afba/GAMES.md
  - file: home.png
    title: 'The home, in season 139'
    caption: 'The game’s home on December 15, 2026, for a guest. Trade is at the top with a PLAY button, and Surge, Higher / Lower, Rain and Survival are under Games, each waiting for a first best. Practice is below them, unranked.'
    date: '2026-12-15'
    source: https://drop.poapkings.com/
---

Elixir Drop is a game for learning Clash Royale card elixir costs. Knowing a card’s cost instantly leaves more attention for everything else in a match, so each mode trains that recall from a different angle: Practice, Surge, Higher / Lower, Trade, Survival, and Rain. Every mode works without an account. Signing in saves progress, badges, and ranked scores.

It came out of Tyler coaching Jamie. [“Counting elixir is a really important part of playing competitive Clash Royale, and I didn’t know what the cards cost.”](https://thingelstad.xyz/interviews/session-9/#q69) He said the first version was a card quiz in a channel of the clan’s Discord bot, and the second a flashcard website. Then: [“I’ve never made a game. I asked Tyler if he’d like to make one, and we thought that with agentic coding we could probably figure it out.”](https://thingelstad.xyz/interviews/session-9/#q69) Codex had the larger hand in this one: [“I think Codex excels at animation and visual effects on a page. In Elixir Drop, for example, Codex played a bigger role.”](https://thingelstad.xyz/interviews/session-10/#q74)

POAP KINGS, Jamie’s Clash Royale clan, runs it, and he counts it among the things he has built with coding agents, [even making a game](https://www.thingelstad.com/2026/09/17/building-and-puzzling-about-software.html). [The first card dropped](https://drop.poapkings.com/updates/) on June 13, 2026, with Practice, built from [a specification](/artifacts/elixir-drop/game-modes-2026-06-13.md/) that wanted it fun before it was timed. Surge, Higher / Lower, and Survival arrived the same day and Trade the next, when [the list of games](/artifacts/elixir-drop/games-2026-06-14.md/) was already seven long. Accounts, player profiles, and the first seasonal ladder followed in July, and the game moved to AWS on August 22.

Players could [sign in with Elixir](https://elixir.poapkings.com/docs/sign-in-with-elixir) from September 14, 2026, and now it is the only way in: a Drop account is an Elixir account, and Drop sends no sign-in mail of its own. Selected seasonal competitions award a gifted Pass Royale, funded by the clan, to the top eligible player, and the [updates feed](https://drop.poapkings.com/updates/) announces new features and season results.

Who plays it against whom: [“You play all the games by yourself, but we adopted a ton of Clash Royale mechanics.”](https://thingelstad.xyz/interviews/session-9/#q69) And how many play: [“It doesn’t have a ton of users. As Elixir gets more popular, maybe Elixir Drop will be too.”](https://thingelstad.xyz/interviews/session-9/#q69)
