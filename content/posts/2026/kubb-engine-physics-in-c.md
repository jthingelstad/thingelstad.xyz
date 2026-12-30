---
date: 2026-12-27
kind: milestone
title: 'Kubb Engine 4.1.8: the physics in C'
summary: 'The world’s step, nearly all of what a throw costs, is now also in C, written out from the Lua by a tool, so the Lua stays the one source. A client that builds the C gets the same throws, to the last bit, in about a tenth of the time, and no golden hash moves. As WebAssembly the engine’s own module takes the place of wasmoon, and the physics of a whole game runs 12 to 23 times faster.'
source: https://github.com/jthingelstad/kubb-engine/pull/236
things:
  - kubb-engine
---
