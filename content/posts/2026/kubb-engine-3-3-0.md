---
date: 2026-12-20
kind: milestone
title: 'Kubb Engine 3.3.0: Kubb Stacking'
summary: 'A match can turn on Kubb Stacking: thrown kubbs that touch in the far half are stood as one stack.'
source: https://github.com/jthingelstad/kubb-engine/pull/166
things:
  - kubb-engine
  - kubb-throwing-wood-web
artifacts:
  - file: kubb-throwing-wood-web/kubb-stacking.png
    title: 'Kubb Stacking, in the Backyard’s lobby'
    caption: 'The Backyard’s lobby in the Park, with Polite Baobab on Team A against Beginner Bot. Down the right are the game’s options: SIDES, FIRST TURNS, RAISE KUBBS, WIND, THROW FOR FIRST and, last, KUBB STACKING, set to On. Under it: “When thrown kubbs touch in the opposing half, stand them together as a stack where they landed, making them easier to knock down.”'
    date: '2026-12-22'
    source: https://play.throwingwood.com/
  - file: kubb-throwing-wood-web/drill-landing-spot.png
    title: 'Where the kubb lands'
    caption: 'The practice pitch set to KUBBS, under the label “Practice · KUBBS · LANDING 3.7 M”. A yellow ring lies by the middle line, a dashed line runs to it from the thrower’s kubb, and a row of white dots comes down into it. The bar at the right marks 3.7 M, the wide button reads THROW, ARC is 47° and SPIN 0.'
    date: '2026-12-22'
    source: https://play.throwingwood.com/
  - file: kubb-engine/changelog-3.3.md
    title: 'What 3.2.1 to 3.3.2 changed'
    caption: 'Four entries cut from the engine’s changelog. In 3.2.1 the bots send emotes, each level in its own manner. Version 3.3.0 adds Kubb Stacking, a match option that is off by default, and makes a drill’s circle the place where the kubb lands. Versions 3.3.1 and 3.3.2 change no throw: the manifest lists all 162 calls, and the Playdate’s settings become a profile named handheld. The entries for 3.2.1 and 3.3.0 quote Jamie.'
    date: '2026-12-21'
    source: https://github.com/jthingelstad/kubb-engine/blob/v3.3.2/CHANGELOG.md
  - file: kubb-engine/golden-hashes-3.3.0.json
    title: 'The golden matches, at 3.3.0'
    caption: 'The 34 matches every copy of 3.3.0 has to replay, with a hash for each of their 1,233 actions. Two are new and have Kubb Stacking on: one on grass that Team B wins in nine turns, and one on sand that the computer wins in seven.'
    date: '2026-12-20'
    source: https://github.com/jthingelstad/kubb-engine/blob/v3.3.0/tests/golden/hashes.json
bundles:
  - kubb-engine/version-3-3
---

![](kubb-stacking.png)

A drill’s circle now marks where the kubb lands, not where it comes to rest.

![](drill-landing-spot.png)

Version 3.2.1, an hour and a half earlier, has the bots send emotes. The web game carries 3.3 beside 3.2 from its version 3.2.32, the same afternoon.
