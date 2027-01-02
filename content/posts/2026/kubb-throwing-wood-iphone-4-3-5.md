---
date: 2026-12-30
kind: milestone
title: 'Throwing Wood 4.3 in the App Store'
summary: 'Apple releases version 4.3.5, build 1117, on engine 4.3.5, for iPhone, iPad and Apple TV. It is the first version 4 in the App Store.'
source: https://github.com/jthingelstad/throwingwood-web/pull/1048
things:
  - kubb-throwing-wood-iphone
  - kubb-engine
artifacts:
  - file: kubb-throwing-wood-iphone/whats-new-4.3.5.png
    title: 'December 30 in What’s new'
    caption: 'The day’s entries on throwingwood.com/changelog/, captured on January 1, 2027. iPhone 4.3.5, on the App Store, build 1117, engine 4.3.5, has four lines: four games with a hand that swings the baton and a new tutorial, less than half the battery in a big Kubb 99 game on an iPhone 16 Pro, games with friends on the server with up to twelve players, and seven languages. Web 4.0.52 and 4.0.53 say that 4.3.5 is in the App Store for Apple TV, and for iPhone and iPad.'
    date: '2026-12-30'
    source: https://throwingwood.com/changelog/#iphone-4.3.5
  - file: kubb-throwing-wood-iphone/metal-battery-2026-12-28.png
    title: 'Battery used in an hour, before and after Metal'
    caption: 'The chart Jamie posted on December 29. Bars give the battery an iPhone 16 Pro used in an hour, whole phone with the screen, before Metal and after: a still pitch, 8.9 and 7.8 percent; aiming, 13.5 and 8.4; a game against a bot, 16.5 and 8.4; Kubb 99 with eight players, 42.5 and 16.5. Each is the average of two recordings of about 70 seconds.'
    date: '2026-12-29'
    source: https://www.thingelstad.com/2026/12/29/i-moved-throwing-wood-to.html
  - file: kubb-throwing-wood-iphone/app-store-4.3.5.md
    title: 'The App Store’s What’s New for 4.3.5'
    caption: 'Two fields cut from the file in the app’s repository that holds the words the App Store shows, as it stood when 4.3.5 was released: What’s New for iPhone and iPad, 3,019 characters, and for Apple TV, 854. Each is marked approved by Jamie on December 29, 2026. The iPhone and iPad field carries the notes for 4.0 below those for 4.3, added on December 30 at his word, since 4.0.0 never shipped there. The sections keep the file’s own headings, which say 4.3.4.'
    date: '2026-12-30'
    source: https://github.com/jthingelstad/throwingwood-apple/blob/8035103e/docs/store/APP-STORE-TEXT.md
---

Apple TV came first. Apple released 4.3.4 for it on December 29 and 4.3.5 early on December 30, and the iPhone and iPad version followed later that day. The Mac’s 4.3.5 was still waiting for review.

Version 4.0.0 was withdrawn before it shipped on iPhone and iPad, so the App Store went from 3.3 to 4.3.5 in one step ([the pull request](https://github.com/jthingelstad/throwingwood-apple/pull/578)). What’s new says what the step holds: Baseball Kubb, Speed Kubb and Power Kubb beside Kubb, a hand that swings the baton, a tutorial for the throw, games with friends played on the server with up to twelve players, and six languages besides English.

![](whats-new-4.3.5.png)

It also holds [Metal](/posts/kubb-throwing-wood-iphone-metal/) and the [physics in C](/posts/kubb-engine-physics-in-c/), both from December 27. Jamie posted the battery measurements as a chart two days later.

![](metal-battery-2026-12-28.png)

## The fixes in 4.3.5

A round of testing on 4.3.4 found the faults that 4.3.5 fixes. In the app, a pitch that closes gives back the graphics memory it held, and a throw the pitch dropped for its rate goes again ([the pull request](https://github.com/jthingelstad/throwingwood-apple/pull/575)).

In the engine, 5 of 1,500 throws into a crowd of kubbs ended differently in C than in Lua. The Lua told “the two pieces keep their order” from “nothing to recover” as false and nil, and the generated C had one value for both. The tool that writes the C now refuses Lua that compares a true or false with nil. No golden hash moved, so 4.3.4 and 4.3.5 share a pitch ([the pull request](https://github.com/jthingelstad/kubb-engine/pull/247)).
