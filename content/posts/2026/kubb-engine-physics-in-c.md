---
date: 2026-12-27
kind: milestone
title: 'Kubb Engine 4.1.8: the physics in C'
summary: 'The physics is now also in C, so a client that builds it gets the same throws, to the last bit, in about a tenth of the time.'
source: https://github.com/jthingelstad/kubb-engine/pull/236
things:
  - kubb-engine
artifacts:
  - file: kubb-engine/physics-in-c-web.png
    title: 'On the web, 12 to 23 times faster'
    caption: 'A chart from Jamie’s post of December 28, 2026, headed “Kubb physics on the web, now 12 to 23 times faster.” Four pairs of bars give the seconds of computing for all the physics in one whole game, in Lua and then in C on a new runtime: Kubb 99 with eight players, 6.7 to 0.57; with four players, 4.4 to 0.27; Kubb between two pros, 3.7 to 0.16; and Kubb on the beach, 1.7 to 0.08. The foot says it is the Kubb Engine as WebAssembly on an M4 Mac on December 27, whole games between computer players, and that every throw lands the same in both.'
    date: '2026-12-28'
    source: https://www.thingelstad.com/2026/12/28/optimizing-throwing-woods-kubb-engine.html
  - file: kubb-engine/physics-in-c-whole-game.png
    title: 'A whole game, 14 times faster'
    caption: 'A chart from the same post, headed “A whole game of kubb, now computed 14 times faster.” Three bars give the seconds of computing for one game of Beach Kubb between two computer players, with the physics, their thinking, scoring and saves: 1.99 with everything in Lua, 0.19 with the physics in C and a new web runtime, and 0.14 after the tuning in the Lua and around the C. The foot names Kubb Engine 4.1.7, 4.1.8 and 4.3.4 in Node on an M4 Mac on December 27, and the median of 3 to 5 runs.'
    date: '2026-12-28'
    source: https://www.thingelstad.com/2026/12/28/optimizing-throwing-woods-kubb-engine.html
  - file: kubb-engine/physics-in-c-memory.png
    title: 'Less memory too'
    caption: 'A chart from the same post, headed “The Kubb Engine uses less memory too.” Three pairs of bars give memory in MiB before and after tuning the first version with C physics, from 4.1.8 to 4.3.4: the whole web engine after a game of Kubb 99 with eight bots, 24.8 to 18.0; what is set aside for the C physics, 6.4 to 1.8; and Lua’s memory at startup, 4.5 to 2.5. The foot says the three measures overlap, so they do not add up.'
    date: '2026-12-28'
    source: https://www.thingelstad.com/2026/12/28/optimizing-throwing-woods-kubb-engine.html
  - file: kubb-engine/native-4.3.4.md
    title: 'The physics in C'
    caption: 'The engine’s document on its C, whole. The world’s step is written in Lua, and a tool reads it and writes the same arithmetic in the same order in C, so a change to the physics is made once, in the Lua. A client that builds the C gets the same throws in about a tenth of the time, and one that does not runs the Lua. On the web it is one WebAssembly module, Lua 5.4 with the C in it, which a browser, Node and a Cloudflare Worker all take. Two tables time whole games on an M4 Mac on December 27: the physics of a game of Kubb between two pros goes from 2.28 seconds to 0.15, and as WebAssembly from 3.7 to 0.16.'
    date: '2026-12-27'
    source: https://github.com/jthingelstad/kubb-engine/blob/v4.3.4/docs/NATIVE.md
bundles:
  - kubb-engine/version-4-3
---

The world’s step is nearly all of what a throw costs. A tool writes it out in C from the Lua, so the Lua stays the one source, and no golden hash moves.

As WebAssembly the engine’s own module takes the place of wasmoon, and the physics of a whole game runs 12 to 23 times faster.

![](physics-in-c-web.png)

![](physics-in-c-whole-game.png)
![](physics-in-c-memory.png)

The charts are from [the post Jamie wrote](https://www.thingelstad.com/2026/12/28/optimizing-throwing-woods-kubb-engine.html) about the work the next day.
