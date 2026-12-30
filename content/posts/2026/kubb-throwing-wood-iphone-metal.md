---
date: 2026-12-27
kind: development
title: 'Metal draws the pitch in the Apple apps'
summary: 'The pitch on iPhone, iPad, Mac and Apple TV is drawn by Metal, and a whole game uses about half the battery it did.'
source: https://github.com/jthingelstad/throwingwood-apple/pull/558
things:
  - kubb-throwing-wood-iphone
artifacts:
  - file: kubb-throwing-wood-iphone/the-gpu-draws-the-pitch.md
    title: 'The GPU draws the pitch'
    caption: 'A section cut from the app’s notes on drawing. Every pitch on iPhone, iPad, Mac and Apple TV is drawn by Metal, with one painter for it and for Core Graphics, and the old renderer is kept behind a switch. A table from a Mac mini M4 on December 27 sets Lua physics, C physics and C physics with Metal side by side over six kinds of play. A second, from an iPhone 16 Pro on December 28, gives the battery used in an hour: a whole game against a bot, 16.5 percent with the old renderer and 8.4 with Metal, and Kubb 99 with eight lanes, 42.5 and 16.5. Memory in Kubb 99 is higher with Metal.'
    date: '2026-12-28'
    source: https://github.com/jthingelstad/throwingwood-apple/blob/5686dbca/docs/RENDER.md
bundles:
  - kubb-throwing-wood-iphone/version-4-testers
---

One painter feeds both Metal and the old Core Graphics renderer, and a test compares the two pixel by pixel. The same day the app took the engine’s physics in C.

Measured on an iPhone 16 Pro the next day, a whole game against a bot used 8.4 percent of the battery an hour with Metal and 16.5 with the old renderer.
