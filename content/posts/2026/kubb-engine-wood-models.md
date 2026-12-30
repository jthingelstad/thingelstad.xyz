---
date: 2026-12-04
kind: development
title: 'The Kubb Engine holds the wood as 3D models'
summary: 'From version 1.13.5 each kubb, king and baton is one closed mesh with its paint, held in the engine itself.'
source: https://github.com/jthingelstad/kubb-engine/pull/131
things:
  - kubb-engine
  - kubb-throwing-wood-web
artifacts:
  - file: kubb-engine/pieces-3d.png
    title: 'The pieces, in 3D'
    caption: 'The “One block of wood” part of the engine’s page: a king with a carved gold crown, a navy band and two red stripes, a kubb with the same band and stripes beside it, and a baton lying on the grass. The page says “These are the engine’s own models. The game on Apple Vision Pro draws exactly these. Drag to turn them.”'
    date: '2026-12-08'
    source: https://throwingwood.com/engine/#pieces
  - file: kubb-engine/wood-1.13.10.md
    title: 'Wood, in the session notes'
    caption: 'How a client asks the engine for a piece. wood.piece answers a kubb, king, baton or stake as one mesh with its paint, wood.sets the painted sets, wood.field the pitch’s lines and stakes, and wood.palette what each scene paints. The king’s crown is “two V grooves sawn across it each way”, 0.073 of its height deep since 1.13.8.'
    date: '2026-12-05'
    source: https://github.com/jthingelstad/kubb-engine/blob/v1.13.10/docs/SESSION.md
bundles:
  - kubb-engine/wood
---

From 1.13.6 the king’s top is carved into its crown, by two V grooves sawn across it each way. Versions 1.13.7 and 1.13.8 add what each scene paints, the stake, the pitch’s lines and the sets’ names. No golden hash moves.

On December 5 the engine’s page began to draw the models, to be turned with a drag.

![](pieces-3d.png)
