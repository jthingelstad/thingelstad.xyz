## The GPU draws the pitch

Every pitch the apps play or show on (iPhone, iPad, Mac, Apple TV) is drawn by Metal. There is
one painter for it and for Core Graphics, so a scene is written once.

- `PitchCanvas` is the list of calls the painter makes: Core Graphics' own names and meanings.
  `CGContext` is one; `MetalCanvas` is the other. New drawing takes a `PitchCanvas`, never a
  `CGContext`. Words and soft shadows go through `words` and `picture`, which Core Graphics
  draws once and the GPU stamps after that.
- `MetalCanvas` turns the calls into triangles, `MetalPainter` sends them (four samples a
  pixel; a shape that crosses itself, and a clip, use the stencil), `MetalPitch` puts them in a
  `CAMetalLayer`. A frame that would be the one already on the screen is not sent. The shaders
  are a string, `MetalShaders.source`, so the package needs no resource.
- A view draws with it by three lines (`PitchLayer`), and still asks by `setNeedsDisplay()`.
- **The old renderer is kept**: `TW_CG=1` in the environment of a debug build, or a device
  without Metal. The Home screen's match, the scene picker and other small pictures inside
  SwiftUI's `Canvas` are Core Graphics still.
- **Many lanes in one picture**: `PitchRenderer.draw(in:lanes:)` takes `PitchLane`s, each a
  camera, a scene and the rectangle it goes in, on every platform. `PitchLane.grid` lays out up
  to twelve; eight on a television are two rows of four.
- **How often**: a ball in the air, a swing or an aim is drawn at the screen's rate; a pitch
  where only the scenery moves 30 times a second; one where nothing moves, not at all.
- **The same picture**: `MetalParityTests` draws every scene upright, on its side, wide and
  from above, throws in four of them, each game mode, the hand and a grid of eight lanes both
  ways and compares every pixel. `METAL_PARITY_OUT=<folder>` keeps each pair and their
  difference to look at. What may differ is the edge of a shape, by a shade.
- Core Graphics without smoothing paints every pixel a shape touches, so the canvas makes such
  a shape half a pixel larger all round; without that the grass is too thin.

### What the pitch costs

`scripts/board-bench.py` plays the real Mac app by itself and measures it: a still pitch in
the day and at night, an aim that moves, throws one after another, a whole game against the
bot, and Kubb 99 with eight lanes. It is a Release build, in an upright window of a phone's
size (402 x 874 pt) at the Mac's 2x, with **a phone's close camera**: `WholePitch.shows` answers
no for that window, where a Mac otherwise shows your own throw the whole pitch. `run --window`
is the app as a Mac shows it, whole pitch and all, if that is the question.

    scripts/board-bench.py build
    scripts/board-bench.py run --label metal --seconds 12 --runs 3
    scripts/board-bench.py run --label cg --env TW_CG=1
    scripts/board-bench.py table build/board-bench/cg.json build/board-bench/metal.json

`--from <checkout>` builds or runs another checkout's app. Close what else is busy first.

Measured 2026-12-27 on a Mac mini M4 at 60 Hz, the middle of three runs of each build taken in
turn (A B C, C B A, A B C), with the one-minute load between 1.3 and 3.7. "Lua physics" is
`main` before the engine's physics moved to C.

| Played | Build | Frames sent/s | CPU ms/s | Main thread ms/s | CPU ms/frame | GPU ms/s | CPU W | MB |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Still pitch, Park | Lua physics | 30 | 303 | 288 | 10.1 | 0 | 0.43 | 130 |
| Still pitch, Park | C physics | 30 | 298 | 282 | 9.9 | 0 | 0.45 | 130 |
| Still pitch, Park | C physics + Metal | 0 | 154 | 134 | - | 0 | 0.05 | 126 |
| Still pitch, Night | Lua physics | 0 | 28 | 7 | - | 0 | 0.00 | 116 |
| Still pitch, Night | C physics | 0 | 29 | 7 | - | 0 | 0.00 | 115 |
| Still pitch, Night | C physics + Metal | 0 | 28 | 7 | - | 0 | 0.00 | 126 |
| Aim moving | Lua physics | 30 | 360 | 344 | 12.0 | 0 | 0.67 | 134 |
| Aim moving | C physics | 30 | 358 | 345 | 11.9 | 0 | 0.67 | 134 |
| Aim moving | C physics + Metal | 30 | 298 | 259 | 9.9 | 12 | 0.13 | 197 |
| Throws | Lua physics | 60 | 580 | 560 | 9.7 | 0 | 2.53 | 141 |
| Throws | C physics | 60 | 570 | 550 | 9.5 | 0 | 2.52 | 145 |
| Throws | C physics + Metal | 51 | 331 | 288 | 6.5 | 26 | 0.16 | 218 |
| Whole game vs a bot | Lua physics | 60 | 636 | 545 | 10.6 | 0 | 2.53 | 172 |
| Whole game vs a bot | C physics | 60 | 631 | 539 | 10.6 | 0 | 2.50 | 176 |
| Whole game vs a bot | C physics + Metal | 48 | 327 | 284 | 6.8 | 24 | 0.15 | 223 |
| Kubb 99, eight lanes | Lua physics | 58 | 948 | 615 | 16.3 | 0 | 4.07 | 236 |
| Kubb 99, eight lanes | C physics | 58 | 948 | 609 | 16.2 | 0 | 3.97 | 241 |
| Kubb 99, eight lanes | C physics + Metal | 51 | 326 | 295 | 6.3 | 39 | 0.57 | 372 |

- **Power is the steadier number.** A chip with little to do slows its clock, so the same work
  takes more milliseconds. An hour earlier, with the load near 3, Metal's throws took 208 ms/s
  and its still pitch 95, against 331 and 154 here, for more watts, not fewer; the old renderer
  moved by about 15% at most. Read Metal's saving in CPU time as 1.7 to 2.7 times for throws.
- Where Metal sends fewer than 60 frames, the rest were the same picture as the last and were
  not sent. None was dropped for want of room on the screen.
- C or Lua physics makes no difference here that is larger than the runs differ by.

What the numbers say about a phone, and do not:

- The shares are the same kind of work a phone does, on the same kind of chip, so the ratio
  between two builds is worth trusting. The milliseconds are an M4's: a phone's are longer.
- Watts are the app's CPU only, as the kernel counts them. The GPU's own power, the screen and
  the radio are not in them.
- GPU time is Metal's own count for each frame, and a slower clock makes it longer. The old
  renderer has none of its own; the window server's share is a column by itself.
- An iPhone's screen is 3x, more than twice this window's pixels, so its own drawing costs more
  with either renderer.
- This Mac's screen is 60 Hz. A Pro iPhone's is 120, where a throw asks for twice the frames.
- Heat and battery have to be measured on a phone. A debug build on an iPhone takes the same
  switches from its scheme (`TW_BENCH=flight`, `TW_BENCH_SECONDS=60`, `TW_TEST_THROW=best`,
  `TW_TEST_PLAYS=0.6`, and `TW_CG=1` for the old renderer) and prints a `BENCH` line; set the
  scheme's build configuration to Release with `DEBUG` defined. Play each for ten minutes from
  the same charge, and read the energy log in Instruments.

### On an iPhone

Whole-phone battery use on an iPhone 16 Pro (iOS 27.3), 2026-12-28: Instruments' Power
Profiler over Wi-Fi with the phone unplugged, so the screen, the GPU and the radio are in it.
Each number is two recordings of 68 seconds, taken old and Metal in turn, less their first 8
seconds. Both sides are one Release build with C physics, the old one with `TW_CG=1`.

| Played | Old, % an hour | Metal, % an hour | Old, each | Metal, each |
| --- | --- | --- | --- | --- |
| Still pitch | 8.9 | 7.8 | 8.7, 9.1 | 7.4, 8.2 |
| Aim moving | 13.5 | 8.4 | 14.0, 13.0 | 8.3, 8.5 |
| Whole game vs a bot | 16.5 | 8.4 | 16.5, 16.6 | 9.1, 7.7 |
| Kubb 99, eight lanes | 42.5 | 16.5 | 48.7, 36.3 | 16.1, 16.9 |

- Kubb 99's two old recordings are far apart, so read its saving as 2 to 3 times.
- The games play themselves without a pause: a person's hour, with its waits, uses less.
- These are short recordings at one charge. They say nothing about a long evening's heat.
- Plugged in, the app's own CPU power was 0.13 W with Metal against 1.76 W in a whole game,
  and 0.23 W against 1.97 W in Kubb 99. The GPU's share is only in the battery numbers.
- Memory in Kubb 99 is higher with Metal: 305 MB against 162 to 187.

