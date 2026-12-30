---
date: 2026-12-28
kind: milestone
title: 'Kubb: Throwing Wood 4.0.0 on the Playdate: Baseball Kubb, and physics in C'
summary: 'Version 4.0.0, build 32, on engine 4.3.4, becomes the download on the Playdate games site. It plays Baseball Kubb, and a throw comes to rest in two or three seconds.'
source: https://github.com/jthingelstad/playdate.thingelstad.xyz/pull/20
things:
  - kubb-throwing-wood
artifacts:
  - file: kubb-throwing-wood/4.0.0-baseball.png
    title: 'Baseball Kubb, bottom of the first'
    caption: 'Baseball Kubb against the Playdate. A scoreboard at the top left reads PLAYDATE 1 and YOU 0, over BOTTOM 1ST and three empty boxes, and the bar across the top reads YOU, BATONS with six marks, and FIELD 1 · BASE 5. The aim circle sits on the dashed line beside the words WIND BACK, with the meter at the right and a plan of the pitch at the lower left.'
    date: '2026-12-28'
    source: https://github.com/jthingelstad/playdate.thingelstad.xyz/blob/d152af7/public/throwing-wood/screens/4.0.0/baseball.png
  - file: kubb-throwing-wood/4.0.0-drill.png
    title: 'Where a drilled kubb will land'
    caption: 'Team B throws a kubb in from 4.5 meters, as the bar across the top says. The kubb is in the air at the upper right, and on the dashed line an oval with a black dot marks where it will land, with a dotted line running from it back to the thrower. The king stands at the left, and five kubbs line the far baseline.'
    date: '2026-12-28'
    source: https://github.com/jthingelstad/playdate.thingelstad.xyz/blob/d152af7/public/throwing-wood/screens/4.0.0/drill.png
  - file: kubb-throwing-wood/4.0.0-throw-times.png
    title: 'Throws finish in 2 to 3 seconds'
    caption: 'A chart from Jamie’s post of December 28, 2026, headed “Throws on the Playdate now finish in 2 to 3 seconds.” Five pairs of bars give the seconds from letting go to every piece at rest, on the December 17 build and on the new engine with its physics in C: a kubb cluster at 5 meters, 10.0 to 2.4; a cluster at 1 meter, 10.0 to 2.1; a drive at 1.5 meters, 12.9 to 2.9; a baseline kubb at 8 meters, 4.0 to 2.1; and a drilled kubb, 9.4 to 2.4. The foot says each was measured on a Playdate and is the median of five runs of the same throw.'
    date: '2026-12-28'
    source: https://www.thingelstad.com/2026/12/28/optimizing-throwing-woods-kubb-engine.html
  - file: kubb-throwing-wood/whats-new-4.0.0.png
    title: 'What’s new in 4.0.0'
    caption: 'The game’s entry on What’s new at throwingwood.com, as it read on December 29, 2026: Playdate 4.0.0, build 32, engine 4.3.4. Four lines follow. A 3.2.0 match has to be finished before updating, the game plays Baseball Kubb against the Playdate for 6 to 9 innings and can turn on Stacking, throws run smoother with no long pause at the end, and a dot shows where a drilled kubb will land.'
    date: '2026-12-29'
    source: https://throwingwood.com/changelog/#playdate-4.0.0
  - file: kubb-throwing-wood/4.0.0-perfbench.txt
    title: 'The timing run of build 32'
    caption: 'What the game’s own benchmark printed at 11:07 on December 28, 2026, for version 4.0.0, build 32, on engine 4.3.4. Four throws are stepped in Lua and then in C, and each comes out the same: over all 1,863 steps a step of physics took 17.59 ms in Lua and 2.11 in C. Five throws are then played through the game five times each, and their medians come to rest in 1.86 to 2.57 seconds. Memory after a full collection is 2,345 KB.'
    date: '2026-12-28'
    source: https://github.com/jthingelstad/throwingwood-playdate/blob/876aee7/telemetry/2026-12-28/bench/perf-c-4.0.0-build32.txt
bundles:
  - kubb-throwing-wood/version-4-0-0
---

Baseball Kubb is played against the Playdate for six to nine innings, and a match can turn on Kubb Stacking.

![](4.0.0-baseball.png)

## Physics in C

The engine’s physics in C is compiled for the Playdate, with the Lua kept as a fallback. A throw that took ten seconds to come to rest now takes two or three. A step of the physics takes 2.11 ms in C, against 17.59 in Lua.

![](4.0.0-throw-times.png)

## Where a kubb will land

A dot shows where a drilled kubb will come down.

![](4.0.0-drill.png)

A match begun on 3.2.0 cannot be resumed.

![](whats-new-4.0.0.png)
