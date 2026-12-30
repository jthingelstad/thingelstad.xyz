---
date: 2026-12-06
kind: milestone
title: 'Kubb: Throwing Wood 1.7.1 for Playdate'
summary: 'Build 27, on engine 1.13.3, is the test build to sideload, the first since 1.1.1. The throw is now a timed one on the crank.'
source: https://throwingwood.com/changelog/
things:
  - kubb-throwing-wood
artifacts:
  - file: kubb-throwing-wood/crank-to-throw.png
    title: Crank to throw
    caption: 'The “Crank to throw” part of the Playdate page on throwingwood.com: “The crank is your arm, and the throw is all timing.” Three numbered steps follow, wind it back, start the swing with the d-pad, A or B, and press again as the arm crosses the solid mark, over a table of the controls before the throw.'
    date: '2026-12-08'
    source: https://throwingwood.com/playdate/#crank
  - file: kubb-throwing-wood/releases-1.7.1.md
    title: 'Releases, to 1.7.1'
    caption: Each version with its build number and what it changed, to 1.7.1, build 27, on December 6, 2026, “the first release since 1.1.1, carrying 1.2.0 to 1.7.0”. Builds 20 to 26 are each marked “not yet released”.
    date: '2026-12-06'
    source: https://github.com/jthingelstad/playdate-kubb/blob/1517eb3524b6a72387d417a9c37ed9ea71a0d080/docs/notes/releases.md
bundles:
  - kubb-throwing-wood/version-1-7-1
---

Wind the crank back, press to start the swing, and press again as the arm crosses the solid mark.

![](crank-to-throw.png)

Against the Playdate no card waits for a press any more. Whose turn it is shows as a cue in the flag, and the Playdate’s own throws are seen through the engine’s TV camera, from near, from the side or from the target, with one cut before the strike.

It carries everything from 1.2.0 to 1.7.0, which were not released. Since 1.5.0 the game plays on grass alone. A frame of a flight whose picture has not changed is no longer drawn, so busy throws settle 3 to 5 percent sooner.
