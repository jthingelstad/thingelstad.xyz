---
date: 2026-12-27
kind: milestone
title: 'The pitch server plays the match'
summary: 'From version 4.0.28 a shared match on engine 4.2 or later runs on the pitch server, not in the browser of whoever is throwing.'
source: https://github.com/jthingelstad/throwingwood-web/pull/1012
things:
  - kubb-throwing-wood-web
artifacts:
  - file: kubb-throwing-wood-web/server-games.md
    title: 'Games that run on the pitch server'
    caption: 'The design for engine 4.2 and later, whole, from the night of December 27, 2026. A table gives the rule: a shared pitch in any mode is run by the pitch server, and one person against bots, practice, two people passing one device and the Playdate run on the device. The server holds the one engine for a match, plays the computers, keeps the clock, lands the kubbs of Kubb 99 and decides the result. An app draws, aims and sends its own player’s actions, and works out its own throw at once so the baton leaves the hand with no wait. Measured on Cloudflare’s local runtime, a whole eight-lane Kubb 99 took 27 ms of work for each second played and 32 of 128 MB.'
    date: '2026-12-27'
    source: https://github.com/jthingelstad/throwingwood-web/blob/9dbf9a6/docs/SERVER-GAMES.md
bundles:
  - kubb-throwing-wood-web/pitch-server
---

Until now the browser of whoever threw decided each throw. The server now plays the computers, keeps the clock and decides the result, so no player’s phone does everyone’s work. A browser still works out its own throw at once, then takes the server’s answer.

The same day a signed-in player got a Backyard, a pitch with their name on it. From 4.0.30 a pitch plays every mode, with up to twelve players in Kubb 99 and King Race.
