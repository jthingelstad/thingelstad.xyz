---
date: 2026-12-21
kind: milestone
title: 'Kubb Engine 4.0.0: game modes'
summary: 'Another game can now be played on Kubb’s pitch, throw and physics, as a game mode kept in a folder of its own outside the core.'
source: https://github.com/jthingelstad/kubb-engine/pull/180
things:
  - kubb-engine
artifacts:
  - file: kubb-engine/modes-4.0.3.md
    title: 'Game modes'
    caption: 'The engine’s document on game modes, whole. A mode is another game played with the same pitch, throw and physics, and Kubb is the absence of one. A mode lives in one folder outside the core, so the Playdate never carries it. The document says how a match names its mode, how a service that runs no engine reads whose turn it is, what a race is, and that a mode still in preview has a revision number of its own.'
    date: '2026-12-21'
    source: https://github.com/jthingelstad/kubb-engine/blob/v4.0.3/docs/MODES.md
  - file: kubb-engine/changelog-4.0.md
    title: 'What 4.0.0 to 4.0.3 changed'
    caption: 'Four entries cut from the engine’s changelog, all from one evening. Version 4.0.0 adds game modes, the boundary another game is played through on Kubb’s pitch, throw and physics, and splits the repository into two lines, 3.x for the apps and 4.0 on main. Then 4.0.1 lets a mode hold several games, 4.0.2 gives one throw its own gravity and air, and 4.0.3 adds races, where every player throws at once on a lane of their own.'
    date: '2026-12-21'
    source: https://github.com/jthingelstad/kubb-engine/blob/v4.0.3/CHANGELOG.md
bundles:
  - kubb-engine/version-4-0
---

Three patches the same evening let a mode hold several games, give one throw gravity and air of its own, and run a race in which every player throws at once. No app takes 4.0 yet, and a Kubb match stays on 3.x.
