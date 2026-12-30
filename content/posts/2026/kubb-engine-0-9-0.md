---
date: 2026-11-20
kind: milestone
title: 'Kubb Engine 0.9.0'
summary: 'The day’s fifth tag: a kubb never rests on an edge, batons aim lower at a kubb’s body, and the computer’s games run shorter.'
source: https://github.com/jthingelstad/kubb-engine/pull/18
things:
  - kubb-engine
  - kubb-throwing-wood-web
  - kubb-throwing-wood-iphone
  - kubb-throwing-wood
artifacts:
  - file: kubb-engine/real-games-0.9.0.png
    title: 0.8.2 and 0.9.0 against the tournaments
    caption: The 150 tournament games in blue, 150 matches on engine 0.8.2 in gray and 150 on 0.9.0 in orange. Batons at field kubbs miss 25.1 percent of the time on 0.9.0, where they had missed 31.3, against the tournaments’ 24.7. A game runs 15.6 turns, down from 24.1; in the tournaments it runs 8.9.
    date: '2026-11-20'
    source: https://github.com/jthingelstad/kubb-engine/pull/18
  - file: kubb-engine/versioning-0.9.0.md
    title: The version rules, at 0.9.0
    caption: The rules as they stood at 0.9.0, with how a game carries several engines, what a game shows as its version, and a note for each release up to 0.9.0.
    date: '2026-11-20'
    source: https://github.com/jthingelstad/kubb-engine/blob/v0.9.0/docs/VERSIONING.md
  - file: kubb-engine/golden-hashes-0.9.0.json
    title: The golden matches, at 0.9.0
    caption: Thirteen matches and the hash of each after every one of their 523 actions. The thirteenth, added in 0.8.0, has a person throw at field kubbs from 0.35 to 2 meters. A minor version brings a new set, and 0.9.0 is one.
    date: '2026-11-20'
    source: https://github.com/jthingelstad/kubb-engine/blob/v0.9.0/tests/golden/hashes.json
  - file: kubb-engine/engine-0.9.0.json
    title: What a client checks its copy against, at 0.9.0
    caption: The same manifest three days on, with a sha256 for each of its 55 Lua files and one for the whole engine as a single bundle.
    date: '2026-11-20'
    source: https://github.com/jthingelstad/kubb-engine/blob/v0.9.0/engine.json
bundles:
  - kubb-engine/release-0-9-0
---

A kubb held up by the ground alone now comes to rest only on a face. In 2,000 drills a surface, edge rests had been 1 in 143 on grass, 1 in 13 on sand and 1 in 62 on snow. Batons aim at a kubb’s body, after a play-test match in which 29 of 41 first touches of a standing piece were on its top. The computer steps up to a kubb a step from the line, and its level is an option of the match.

## Against the tournament games

A game ran 24.1 turns on 0.8.2 and runs 15.6 on 0.9.0, where tournament players take 8.9. Batons at field kubbs miss 25.1 percent of the time, down from 31.3, against their 24.7.

![](real-games-0.9.0.png)

It has a new set of golden matches, 13 of them with 523 hashes, and a pitch will not put a 0.8 player and a 0.9 player in one match. The web game moves to it the same day, and the Playdate and iPhone games on their main branches.
