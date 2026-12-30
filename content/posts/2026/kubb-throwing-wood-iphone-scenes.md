---
date: 2026-11-20
kind: development
title: 'Kubb: Throwing Wood for iPhone gets scenes'
summary: 'Version 0.4, build 144, goes to TestFlight: a match can be played in the Day, at Night under a full moon, or in Neon.'
source: https://github.com/jthingelstad/throwingwood-ios/pull/34
things:
  - kubb-throwing-wood-iphone
artifacts:
  - file: kubb-throwing-wood-iphone/night-aim.png
    title: Aiming at Night
    caption: The first turn of a match against the computer at Night, under a full moon and stars. The baselines glow pale green, the king is lit at the center, and the clock, the sliders and the score bar are dark to match.
    date: '2026-11-20'
  - file: kubb-throwing-wood-iphone/neon-flight.png
    title: A baton in Neon
    caption: A baton in flight in Neon, a white outline over a black world on a grid of faint blue lines, toward base kubbs edged in violet, with the king in pink. SKIP is low on the right.
    date: '2026-11-20'
  - file: kubb-throwing-wood-iphone/scene-row.png
    title: The Scene row
    caption: 'Play the computer, its card dark in the night scene. Scene: Night is the last row, under Computer level, Surface, Opening, Raising, Wind and Kubbs.'
    date: '2026-11-20'
  - file: kubb-throwing-wood-iphone/computer-level.png
    title: The computer’s level, for the match
    caption: 'Play the computer on version 0.3. Computer level is a row of the match, beside surface, opening, raising, wind and kubbs, and the player’s own level is one line above it: “Throwing at Club. Change in Settings.”'
    date: '2026-11-20'
  - file: kubb-throwing-wood-iphone/tilt-slider.png
    title: A slider that stops anywhere
    caption: TILT 10R, a value between the ticks, and ARC 32°, with the hint TILT LEANS THE BATON TO STEER IT THROUGH A GROUP.
    date: '2026-11-20'
  - file: kubb-throwing-wood-iphone/menu-0.3.png
    title: The match menu, and its version
    caption: Your level, sound, haptics, the meter and its side, then SEND FEEDBACK, SCORE SHEET, HOME, RESIGN and BACK TO MATCH. At the foot, Throwing Wood 0.3 (0.9.0), then build 129, then “Also plays 0.8.2, 0.7.4”.
    date: '2026-11-20'
bundles:
  - kubb-throwing-wood-iphone/scenes-0-4
---

A scene is a look only and never changes a throw. It is an option of the match, and the controls take its colours too.

![](night-aim.png)
![](neon-flight.png)

![](scene-row.png)

It passed Apple’s Beta App Review early the next morning, as did build 132, version 0.3, and both went to the outside testers. In 0.3, on engine 0.9.0, the computer’s level is an option of the match, and ARC, TILT and SPIN are sliders that stop anywhere.

![](computer-level.png)
![](tilt-slider.png)

![](menu-0.3.png)

The pictures are from the iOS simulator, with matches made up for them.
