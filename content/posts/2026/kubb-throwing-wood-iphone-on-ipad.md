---
date: 2026-11-19
kind: development
title: 'Kubb: Throwing Wood for iPhone plays on an iPad'
summary: 'The iPhone game becomes universal, the same game on a bigger screen, and goes to the testers in build 90 that evening.'
source: https://github.com/jthingelstad/throwingwood-ios/pull/22
things:
  - kubb-throwing-wood-iphone
artifacts:
  - file: kubb-throwing-wood-iphone/ipad-upright.png
    title: An iPad mini, upright
    caption: The first turn of a match against the computer on an iPad mini held upright. It is the phone’s upright layout with more pitch around it, the clock in the middle, ARC and SIDE VIEW on one side and TILT and STAND on the other.
    date: '2026-11-19'
  - file: kubb-throwing-wood-iphone/ipad-on-its-side.png
    title: An iPad Pro 13-inch, on its side
    caption: The first turn again, on an iPad Pro 13-inch on its side, in the web’s wide layout. The clock grows with the screen, low on the right for the throwing hand, and TILT, STAND, ARC and SIDE VIEW sit at the far left with the minimap beside them.
    date: '2026-11-19'
  - file: kubb-throwing-wood-iphone/ipad-linear-left.png
    title: The linear meter on the left
    caption: An iPad mini on its side with the linear meter chosen at the left edge, at its full length, and the plan’s controls mirrored to the far right.
    date: '2026-11-19'
  - file: kubb-throwing-wood-iphone/ipad-punishment-kubb.png
    title: A punishment kubb
    caption: Placing a punishment kubb on an iPad Pro 13-inch on its side. The card keeps the web’s width in the corner instead of stretching across the screen; drag or tap a spot clear of the red circles, then PLACE IT.
    date: '2026-11-19'
bundles:
  - kubb-throwing-wood-iphone/ipad-pictures
---

Jamie: “The idea of an iPad version would just be to give us a little bit bigger screen” ([the app’s notes](https://github.com/jthingelstad/throwingwood-ios/blob/main/docs/RENDER.md)). Nothing is drawn for the iPad that the phone lacks.

![](ipad-upright.png)

The layout goes by the window, not the device. Upright is the phone’s layout, and on its side or in a resizable window it is the web’s wide one, with TILT, ARC and STAND at the far edge from the meter. An iPad turns all four ways.

![](ipad-on-its-side.png)

![](ipad-linear-left.png)
![](ipad-punishment-kubb.png)

The pictures are from the simulator, on an iPad mini and an iPad Pro 13-inch, with a match made up for them.
