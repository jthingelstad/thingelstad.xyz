---
date: 2026-11-17
kind: milestone
title: 'Kubb: Throwing Wood 0.9.6'
summary: 'The Playdate game’s physics release, with the night’s fixes measured against MuJoCo, real throws on video and a fuzzer, and a new bundle id at the game’s own domain.'
source: https://thingelstad.xyz/things/kubb-engine/
things:
  - kubb-throwing-wood
  - kubb-engine
artifacts:
  - file: kubb-throwing-wood/physics-drill-run-on.png
    title: A drilled kubb, against real drills
    caption: How far a drilled kubb runs on over grass after it first touches, against 119 drills measured from public tournament video. With friction in the bounce the game’s median went from 88 to 68 centimeters, and the drills that stop within 30 centimeters from 4 in 100 to 19. Real ones run on a median of 22.
    date: '2026-11-17'
  - file: kubb-throwing-wood/physics-row.png
    title: One baton into a row of touching kubbs
    caption: The friction took the row of four from 16 hits in 100 felling all of it to none, because the push stopped at the second kubb. Letting the bounce carry along the row brought it to 35, inside what the video shows. On the same 60 throws MuJoCo fells one or more every time, and so does the game again.
    date: '2026-11-17'
  - file: kubb-throwing-wood/physics-mjref.png
    title: MuJoCo, before and after
    caption: How far the game strays from MuJoCo for each kind of case, before the friction in the bounce and after the night’s last fix. A baton at the king went from 0.158 to 0.029. A dropped kubb is the one that moved away, 0.083 to 0.104, because it now bounces a little more than MuJoCo’s, which does not bounce at all. A baton’s flight, fixed earlier that night, went from 0.54 at most to 0.05.
    date: '2026-11-17'
  - file: kubb-throwing-wood/physics-fuzz-now.png
    title: The fuzzer, after
    caption: The fuzzer on the game’s main branch on November 17, against its evening run. A baton sinking into a kubb or the king fell from 4.75 throws in 100 to 0.71, once a baton lying along a face or edge met it along its length. A piece that never rests fell from 1.19 to 0.19, once a kubb lying on another could sleep. The two step rates now disagree a little more often.
    date: '2026-11-17'
  - file: kubb-throwing-wood/physics-device.png
    title: Frames a second on the Playdate
    caption: The game’s own bench on a Playdate, before the friction and the row fix and after them. Aiming 28.5 frames a second, a baton in flight 26.8 and the impact 31.4, the same as before or a little faster. The physics took 3.82 milliseconds a step over the bench’s match, from 3.84.
    date: '2026-11-17'
bundles:
  - kubb-throwing-wood/night-fixes
---

Three checks had been built on the evening of November 16: a fuzzer, a second physics engine to compare with, and throws measured from public Kubb videos. They agreed that pieces slid too far once they landed or were struck. The fixes went in that night, each measured by all three first.

## A drilled kubb runs on less

An impact’s friction is now part of its bounce. A drilled kubb runs on a median of 68 centimeters on grass, where it had run 88.

![](physics-drill-run-on.png)

## A row falls as a row

That friction stopped a row of touching kubbs from falling together, so the last fix of the night lets the bounce carry along it.

![](physics-row.png)

## The checks, after

![](physics-mjref.png)
![](physics-fuzz-now.png)

On the Playdate the frames a second are the same as before, or a little faster.

![](physics-device.png)

Because the bundle id moved to `com.throwingwood.playdate`, a Playdate that had an earlier build starts fresh. The charts were drawn for this site from the tools’ output and from the figures in the game’s notes.
