---
date: 2026-11-19
kind: development
title: 'Kubb: Throwing Wood’s controls, remade for a hand'
summary: 'The web and iPhone games take the same new controls: a clock or a linear meter as the player’s choice, a hint on the meter, and a phone turned on its side.'
source: https://github.com/jthingelstad/kubb.thingelstad.xyz/blob/main/docs/CLIENT.md
things:
  - kubb-throwing-wood-web
  - kubb-throwing-wood-iphone
artifacts:
  - file: kubb-throwing-wood-web/hint-clock-phone.png
    title: The hint, on a phone
    caption: A player who has not managed a throw is shown one on the clock, a ghost of the knob winding back and flicking, and a ghost fingertip on a track round the outside of the ring, where a finger can turn it without covering it. The flag says FLICK!
    date: '2026-11-19'
  - file: kubb-throwing-wood-web/hint-linear-phone.png
    title: The hint, on the linear meter
    caption: The same hint on the linear meter at the screen’s edge, the ghost fingertip low on the screen where a finger draws the knob back without covering the track. The flag says FLING!
    date: '2026-11-19'
  - file: kubb-throwing-wood-web/hint-clock-mouse.png
    title: The hint, with a mouse
    caption: On a laptop the ghost is a mouse pointer on the clock’s knob.
    date: '2026-11-19'
  - file: kubb-throwing-wood-web/phone-on-its-side.png
    title: A phone on its side
    caption: A phone turned on its side gets the wide layout. TILT, STAND, ARC and SIDE VIEW sit at the far edge for one hand, the minimap beside them, and the clock low on the other side for the throwing hand.
    date: '2026-11-19'
  - file: kubb-throwing-wood-web/menu.png
    title: The menu
    caption: YOUR LEVEL, METER (Clock or Linear), METER SIDE (Left or Right), SURFACE and SOUND, then HOW TO THROW, SEND FEEDBACK, RULES and HOME. The last line gives the site’s version, its build and the engine it ran when this was taken, 0.5.1; the site went live on engine 0.7.1 later that day.
    date: '2026-11-19'
  - file: kubb-throwing-wood-iphone/aim-clock.png
    title: Aiming, with the clock
    caption: The first turn of a match against the computer. The clock is the meter, wound back on the left and stopped on the blue mark, with ARC and SIDE VIEW on one side of it and TILT and STAND on the other.
    date: '2026-11-19'
  - file: kubb-throwing-wood-iphone/stand.png
    title: STAND
    caption: The plate shows the throwing line from above with a ring where the thrower stands. Dragging it moves the thrower, and the caption says where to, 1.5 meters right and 2.1 back here.
    date: '2026-11-19'
  - file: kubb-throwing-wood-iphone/raise-by-touch.png
    title: Raising by touch
    caption: A fallen field kubb being raised. Touch it, or drag it toward an end, to stand it there; AUTO lets the engine choose, and the menu’s Raising does it for the rest of the game.
    date: '2026-11-19'
bundles:
  - kubb-throwing-wood-web/made-for-touch
---

Jamie, that day: “I’m considering a player preference for a circular meter (clock) versus a linear meter ... The logic is the same to me. Just a choice if you want to spin your thumb or crank -- or use a different hand to flick” ([the site’s notes](https://github.com/jthingelstad/kubb.thingelstad.xyz/blob/main/docs/CLIENT.md)).

![](menu.png)

## A hint on the meter

A player who has not managed a throw is shown one on the meter itself, with a line of coaching for the first few.

![](hint-clock-phone.png)
![](hint-linear-phone.png)

![](hint-clock-mouse.png)

## A phone on its side

It gets the wide layout, with the plan’s controls at the far edge. Jamie: “in landscape the tilt, arc, stand controls should be pushed to the left hand side of the screen so the user can control those with the left hand and the throw with the right hand” ([the app’s notes](https://github.com/jthingelstad/throwingwood-ios/blob/main/docs/RENDER.md)).

![](phone-on-its-side.png)

## On the iPhone

ARC and TILT are sliders, STAND replaced WALK, and a kubb is raised by touching it.

![](aim-clock.png)
![](stand.png)

![](raise-by-touch.png)

The pictures are from the games’ own tests and the iOS simulator, with a match made up for them.
