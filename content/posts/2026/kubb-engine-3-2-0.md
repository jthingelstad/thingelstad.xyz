---
date: 2026-12-17
kind: milestone
title: 'Kubb Engine 3.2.0'
summary: 'The games and the engine now share one set of rounded pieces, a kubb of 400 grams, a baton of 250 and a king of 1,200.'
source: https://github.com/jthingelstad/kubb-engine/pull/160
things:
  - kubb-engine
artifacts:
  - file: kubb-engine/pieces-3.2.0.md
    title: 'The pieces, measured'
    caption: 'The top of the engine’s piece model for 3.2, up to the end of its notes on the release. A table gives each piece’s size and mass: a kubb of 70 by 70 by 150 millimeters and 400 grams, a baton 44 across and 300 long at 250 grams, a king of 90 by 90 by 300 at 1,200 grams, and a pin 19 across. The sizes are from the U.S. Championship Rules, and the masses are nominal, not scale readings.'
    date: '2026-12-17'
    source: https://github.com/jthingelstad/kubb-engine/blob/v3.2.0/docs/PIECES.md
  - file: kubb-engine/changelog-3.2.0.md
    title: 'What 3.2.0 changed'
    caption: 'The entry for 3.2.0, cut from the engine’s changelog. Throws change for ARC, the automatic stance, close drives, inkasts and contact, and it shares a match only with 3.2.x. ARC sets the launch angle, a release before the mark pulls right and one after pulls left, and on grass a Pro expecting six or seven field kubbs opens near the corner.'
    date: '2026-12-17'
    source: https://github.com/jthingelstad/kubb-engine/blob/v3.2.0/CHANGELOG.md
  - file: kubb-engine/golden-hashes-3.2.0.json
    title: 'The golden matches, at 3.2.0'
    caption: 'The 32 matches every copy of 3.2.0 has to replay, with a hash for each of their 1,150 actions. The first, on grass, ends in seven turns with Team B the winner on 14 hits from 16 batons, where 3.1.0 had 12.'
    date: '2026-12-17'
    source: https://github.com/jthingelstad/kubb-engine/blob/v3.2.0/tests/golden/hashes.json
  - file: kubb-engine/engine-3.2.0.json
    title: 'The manifest of 3.2.0'
    caption: 'The engine’s name and version, where its core, session and pitch were taken from, a sha256 for each of its 95 Lua files, and one for the whole engine as a single bundle.'
    date: '2026-12-17'
    source: https://github.com/jthingelstad/kubb-engine/blob/v3.2.0/engine.json
bundles:
  - kubb-engine/version-3-2
---

ARC alone sets the angle a baton leaves at. A release before the mark pulls right and one after pulls left, and the computer throws with the same timed launch. It shares a match only with 3.2.x.
