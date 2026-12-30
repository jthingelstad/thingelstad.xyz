---
date: 2026-11-20
kind: development
title: 'Kubb: Throwing Wood on the web gets observer mode'
summary: 'Version 0.8.0: anyone can watch an open game from the open games list, in step at once and never able to act, with a camera to move round the pitch.'
source: https://github.com/jthingelstad/kubb.thingelstad.xyz/pull/93
things:
  - kubb-throwing-wood-web
artifacts:
  - file: kubb-throwing-wood-web/open-games.png
    title: JOIN or WATCH
    caption: 'Open games, “These pitches are open to anyone. Join one and pick a side, or watch a match.”, and one row: 2 of 12 on the pitch, in play, made just now, with JOIN and WATCH.'
    date: '2026-11-20'
    source: https://throwingwood.com/web/
  - file: kubb-throwing-wood-web/watch-wide.png
    title: The wide view, as it begins
    caption: The whole pitch from high on the sideline, with North to throw. Low on the left is the hint “Drag to look around. Scroll to zoom.”
    date: '2026-11-20'
    source: https://github.com/jthingelstad/kubb.thingelstad.xyz/pull/93
  - file: kubb-throwing-wood-web/watch-moved.png
    title: The same pitch, moved
    caption: After a drag and a scroll the eye has turned round and come closer, looking along the center line past the king. RESET VIEW is low on the left.
    date: '2026-11-20'
    source: https://github.com/jthingelstad/kubb.thingelstad.xyz/pull/93
  - file: kubb-throwing-wood-web/watch-neon-moved.png
    title: Moved, in Neon
    caption: The same moved view in Neon, the pitch’s lines in cyan light and the king lit pink at the center.
    date: '2026-11-20'
    source: https://github.com/jthingelstad/kubb.thingelstad.xyz/pull/93
bundles:
  - kubb-throwing-wood-web/watching
---

Jamie asked for it: “I want to allow an observer to view open games that people are playing” ([the site’s notes on watching](https://github.com/jthingelstad/kubb.thingelstad.xyz/blob/main/docs/OBSERVER.md)). Beside JOIN on the open games list there is now WATCH.

![](open-games.png)

Anyone watching in the wide view can turn, tilt, move and zoom the camera with a mouse, fingers or the keys, and RESET VIEW goes back to where it began.

![](watch-wide.png)
![](watch-moved.png)

![](watch-neon-moved.png)

Version 0.7.1, just before it, put the device’s settings in one place, with a name typed once. The match in the captures is the computer against itself, on a test server.
