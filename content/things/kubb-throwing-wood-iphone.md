---
title: 'Kubb: Throwing Wood for iPhone'
summary: 'Kubb: Throwing Wood as a native iPhone app, begun on November 17, 2026. It runs the Kubb Engine in Lua with musl’s math built in, so its throws match the web game’s hash for hash, and it plays on the same pitches. It has been in the App Store since November 24, 2026, and plays on an iPad too. The same project builds an app for Apple TV, a build for the Mac, and a game for Apple Vision Pro on which work was frozen on December 21. Version 3.3.0, in the App Store since December 24, has accounts, pitches that last, badges, chips, emotes and Sign in with Apple. Version 4 has been with testers since December 26, and since December 27 Metal draws its pitch.'
collection: Games
status: active
url: https://apps.apple.com/us/app/kubb-throwing-wood/id6836326990
started: '2026-11-17'
topics:
  - play
  - agents
sources:
  - kind: github
    repository: jthingelstad/throwingwood-apple
    role: implementation
  - kind: website
    url: https://throwingwood.com/privacy/
    role: reference
  - kind: website
    url: https://throwingwood.com/ios/
    role: reference
  - kind: website
    url: https://apps.apple.com/us/app/kubb-throwing-wood/id6836326990
    role: distribution
  - kind: website
    url: https://throwingwood.com/changelog/
    role: reference
  - kind: website
    url: https://www.thingelstad.com/2026/11/25/introducing-kubb-throwing-wood.html
    role: reference
connections:
  - to: kubb-engine
    label: runs
    detail: The app carries a tagged release of the Kubb Engine byte for byte, in Lua 5.4 with musl’s math compiled in, and its tests play the engine’s golden matches and check every hash.
    source: https://github.com/jthingelstad/throwingwood-ios
  - to: kubb-throwing-wood-web
    label: plays on the same pitches as
    detail: A pitch link opens in the app, and a phone and a browser can play opposite sides of the same match.
    source: https://github.com/jthingelstad/throwingwood-ios/blob/main/docs/ONLINE.md
face: aim-clock.png
story:
  color: '#c85a1e'
  introduction: The web’s match, in the hand.
  engineering:
    - A SwiftUI app for iOS 26, in Swift with no third-party packages, built on the skeleton of the Road Sign Math app.
    - The game is the Kubb Engine, run in Lua 5.4.5, the Lua that wasmoon 1.16 builds. Apple’s math library differs from the web’s in the last bit on some arguments, so musl 1.2.5’s math is compiled in instead, with every name renamed so nothing falls back to Apple’s, and no fused multiply-adds.
    - The pitch is drawn in heavy ink frames with hard shadows, from what the engine reports after every action. Core Graphics drew it until December 27, 2026. Since then Metal draws it on iPhone, iPad, Mac and Apple TV, through one painter that either renderer takes, and a test draws every scene both ways and compares every pixel.
    - Since December 27, 2026, the app builds the engine’s physics in C beside the Lua. Version 4.3.4, with testers, carries engine 4.3.4 alone, and its shared games are played by the pitch server.
    - Online play is the web’s pitch server, spoken to over a Foundation WebSocket since build 162, so the app joins the same lobbies and the same matches as a browser.
    - The layout reads the window’s size, never the device’s. A window taller than 1.05 times its width is laid out upright and any other wide, so an iPad upright, on its side or in a resizable window gets one of the same two layouts as a phone.
    - Wood knocks on impact, and Core Haptics taps as the dial’s arm enters or leaves a target band and when the king falls; sound and haptics each have a switch.
    - Since December 2, 2026, the project also builds an Apple TV app and an Apple Vision Pro app, on the same kit and the same engine, under the iPhone app’s bundle id and one App Store record. The TV has no throw controls. It makes a pitch by joining it as a player that never takes a side, so the pitch server makes it the host. The headset draws the pitch in RealityKit, and hand tracking turns a swing into the throw the iPhone’s Direct control sends.
    - Since December 4, 2026, the Apple TV plays practice and a match against the computer on its own. A swipe down on the Siri Remote’s clickpad is the pull, a lift starts the swing and a click releases, and a game controller’s right trigger pulls by its depth. Before its first throw the TV measures the remote’s lag over 8 sweeps. The same screens run on an iPad as PITCH DISPLAY, laid out at 1920 by 1080 and scaled whole to the window.
    - Since version 2.1.0 the app carries two engines, this release’s and the previous release’s, so a pitch with an App Store build on it still plays.
    - In version 3.0.0 the Apple TV signs in with a code on its screen, which a signed-in player confirms on a page of the web game in a phone’s browser.
  stack:
    - Swift
    - SwiftUI
    - iOS 26
    - iPadOS 26
    - Lua 5.4
    - musl
    - Core Graphics
    - Metal
    - Mac Catalyst
    - TestFlight
    - tvOS 26
    - visionOS 26
    - RealityKit
  source: https://github.com/jthingelstad/throwingwood-ios
  sourceLabel: Read the app
  related:
    - kubb-engine
    - kubb-throwing-wood-web
    - kubb-throwing-wood
    - planet-kubb-score
  questions:
    - Can I play someone on the website from my iPhone?
    - Why does the app bring its own math library?
    - How does the timed throw work?
bundles:
  - id: review-pictures
    title: The review pictures
    caption: Captures of the app in the iOS simulator on an iPhone 16e, from the pictures its repository keeps for review, with a match made up for them, on November 19, 2026. You and CPU, Maple and Birch are the pictures’ own names.
  - id: version-0-5
    title: Settings and watching, in version 0.5
    caption: Captures of the app in the iOS simulator on an iPhone 16e, from the pictures its repository keeps for review, on the night of November 20, 2026, from version 0.5 on the app’s main branch, which is in no TestFlight build yet. Maple, Rowan and Birch are the pictures’ own names, and the open pitches were made up for them.
artifacts:
  - file: aim-linear.png
    bundle: review-pictures
    title: Aiming, with the linear meter
    caption: The same throw with the linear meter, the clock unrolled into a track at the screen’s edge. Draw the knob back to the orange mark and fling it up to the blue one. Which meter, and which edge, is the player’s choice in the menu.
    date: '2026-11-19'
  - file: hint-clock.png
    bundle: review-pictures
    title: The hint, on the meter
    caption: A player who has not managed a throw is shown one on the meter itself, a ghost of the knob pulling back, holding and flicking, with a ghost fingertip beside the ring where a finger can turn it without covering it.
    date: '2026-11-19'
  - file: coach.png
    bundle: review-pictures
    title: The coach line
    caption: PULL BACK TO THE ORANGE MARK, over the meter’s own WIND BACK, for a phone that has thrown fewer than three times.
    date: '2026-11-19'
  - file: on-its-side.png
    bundle: review-pictures
    title: On its side
    caption: The phone turned on its side lays the match out as the web’s wide screen. TILT, STAND, ARC and SIDE VIEW sit at the far edge for the left hand, and the clock low on the right for the throwing hand.
    date: '2026-11-19'
  - file: score-sheet.png
    bundle: review-pictures
    title: The score sheet
    caption: A finished match against the computer in Planet Kubb Notation, written by the engine. Each team here is one player, so the throws carry no player’s name.
    date: '2026-11-19'
  - file: send-feedback.png
    bundle: review-pictures
    title: Send feedback
    caption: The card that sends a report about a throw that looked wrong, or anything else, in one box. It says what goes with it, and that it is kept privately.
    date: '2026-11-19'
  - file: settings-card.png
    bundle: version-0-5
    title: The Settings card
    caption: 'Settings, from home: Your name, Your level (Beginner, Club or Pro), Sound, Haptics, Meter (Clock or Linear) and Meter side, with “On a screen held upright the clock stays in the middle; the side moves the linear meter.” and BACK.'
    date: '2026-11-20'
  - file: open-games.png
    bundle: version-0-5
    title: Open games
    caption: 'Play online: START A PITCH and JOIN A PITCH, then Open games, “These pitches are open to anyone. Join one and pick a side, or watch a match.”, with two pitches, each with JOIN and WATCH.'
    date: '2026-11-20'
  - file: watch-moved.png
    bundle: version-0-5
    title: Watching, the view moved
    caption: Turn 1, “Maple throws”, watched after the view has been turned, lowered and brought closer. RESET VIEW is low on the left.
    date: '2026-11-20'
  - file: watch-card.png
    bundle: version-0-5
    title: The watcher’s card
    caption: 'Between matches: Watching, “Waiting for Maple to start the match.”, Team A Maple, Team B Rowan, Watching Birch (you), then JOIN THIS PITCH and HOME.'
    date: '2026-11-20'
---

Kubb: Throwing Wood for iPhone is the game Jamie began on the Playdate, made for a phone. It plays practice, a match against the computer, and matches on a shared pitch with friends, and a phone and a browser can play opposite sides of the same match. At the end of a match the score sheet is there in [Planet Kubb Notation](/things/planet-kubb-score/), with a rematch a button away.

It is native, written in Swift, but the game in it is not new code. It runs [the Kubb Engine](/things/kubb-engine/), the same Lua the [Playdate game](/things/kubb-throwing-wood/) and [the game on the web](/things/kubb-throwing-wood-web/) run, copied in from a tagged release. For a phone and a browser to share a match, every throw has to land in the same place on both, to the last bit. The web’s Lua runs in WebAssembly with musl’s math library, and Apple’s differs from it in the last digit on some numbers, so the app compiles musl’s math into its own Lua and uses nothing of Apple’s for it. Its tests play the engine’s golden matches and check every hash.

It was begun on November 17, 2026, the day the engine came out of the Playdate game. That day it ran the engine natively, hash for hash with the web, and played practice throws. The next day it played a whole match against the computer, joined pitches online, knocked wood with sound and haptics, and went into TestFlight with a small group of testers.

On November 19 it took on, alongside the web game, the controls the two share, and the phone could be turned on its side. Jamie, that day: “Given we have a widescreen view for web, can we extend that to support iPhone rotated display?” And: “in landscape the tilt, arc, stand controls should be pushed to the left hand side of the screen so the user can control those with the left hand and the throw with the right hand” ([the app’s notes](https://github.com/jthingelstad/throwingwood-ios/blob/main/docs/RENDER.md)). Both are in it.

Later that day it became an iPad app as well. Jamie: “The idea of an iPad version would just be to give us a little bit bigger screen” ([the app’s notes](https://github.com/jthingelstad/throwingwood-ios/blob/main/docs/RENDER.md)). So [the iPad](/posts/kubb-throwing-wood-iphone-on-ipad/) plays the same game, with the same throw and the same cards, and nothing is drawn for it that the phone lacks. The layout goes by the window, not the device: [upright](/artifacts/kubb-throwing-wood-iphone/ipad-upright.png/) is the phone’s layout, and [on its side](/artifacts/kubb-throwing-wood-iphone/ipad-on-its-side.png/) or in a resizable window it is the web’s wide one.

The first outside testers got it on November 20, once builds 113 and 121 had passed Apple’s Beta App Review, and anyone can join them from [the TestFlight link](https://testflight.apple.com/join/rTx8uTn1) on [the game’s iPhone page](https://throwingwood.com/ios/). Versions 0.3, 0.4 and 0.5 reached the app’s main branch by that night, each following the web: [the highlight reel and sliders that stop anywhere](/posts/kubb-throwing-wood-highlight-reels/), then [scenes](/posts/kubb-throwing-wood-iphone-scenes/), where the controls take a scene’s colours too, “dark mode for the game,” in Jamie’s words ([the app’s guide](https://github.com/jthingelstad/throwingwood-ios/blob/main/AGENTS.md)), then one Settings card and [watching](#artifacts-version-0-5), with the same rules as [the web’s](/posts/kubb-throwing-wood-web-observer/).

Apple approved version 1.0.0, build 260, on November 24, 2026, and it went live in [the App Store](https://apps.apple.com/us/app/kubb-throwing-wood/id6836326990) for iPhone and iPad ([the pull request](https://github.com/jthingelstad/throwingwood-ios/pull/58)). It has seven places to play and [the king’s crown for its icon](/artifacts/kubb-throwing-wood-iphone/app-icon.png/). Jamie introduced the game on his blog the next day: “I have always thought it would be fun to have a ‘real’ Kubb game to play on my iPhone or online, and I’ve been able to make that a reality!” ([his post](https://www.thingelstad.com/2026/11/25/introducing-kubb-throwing-wood.html)). Versions 1.1.0, 1.4.0 and 1.9.0 followed in the App Store by December 3, each on a newer engine, and [the pictures for the App Store](/posts/kubb-throwing-wood-iphone-1-1-0/) were [taken again](/posts/kubb-throwing-wood-iphone-1-9-0/) as the game changed.

On December 2 the app’s repository gained two more apps, which share its bundle id and its one App Store record. One is for Apple TV ([the pull request](https://github.com/jthingelstad/throwingwood-ios/pull/119)). The television starts a pitch and shows its code and a QR code, the players throw on their phones or on the web, and the TV shows the match full screen. Since December 4 it also plays on its own, thrown with the Siri Remote: a swipe down on the clickpad pulls, a lift starts the swing and a click releases ([the pull request](https://github.com/jthingelstad/throwingwood-ios/pull/149)). The other is a game for Apple Vision Pro ([the pull request](https://github.com/jthingelstad/throwingwood-ios/pull/118)). The pitch lies at life size on the floor of the room, 5 meters by 8, or small on a table, and a player pinches the baton waiting by the hand, swings underhand and opens the fingers. On December 21 [work on the Vision Pro app was frozen](/artifacts/kubb-throwing-wood-iphone/vision-pro-frozen.md/): it is no longer built, and its code stays. The day before, the project had gained [a build for the Mac](/artifacts/kubb-throwing-wood-iphone/mac-3.3.0.md/), the iPhone and iPad app through Mac Catalyst.

Version 2.0.0, build 564, reached the App Store on December 7 for iPhone and iPad, and on December 9 for Apple TV ([What’s new](https://throwingwood.com/changelog/)). Its throw is the web’s timed throw, [a pull, a let-go and a tap](/artifacts/kubb-throwing-wood-iphone/store-2.0.0-meter.png/), and Clock, Linear and Direct are gone ([the pull request](https://github.com/jthingelstad/throwingwood-ios/pull/143)).

For the next eleven days the App Store stayed at 2.0.0 while testers got what the web was adding. [Version 3.0.0](/posts/kubb-throwing-wood-iphone-3-0-0-testers/), on December 10, has accounts, pitches that last, tags and badges; then came [Pick a pitch and the Backyard](/posts/kubb-throwing-wood-iphone-pick-a-pitch-testers/), chips and emotes, and on December 17 [engine 3.2 alone](/posts/kubb-throwing-wood-iphone-3-2-0-testers/), hours after the web. On December 18 [3.2.0 was in the App Store](/artifacts/kubb-throwing-wood-iphone/whats-new-3.2.0.png/) for iPhone, iPad and Apple TV. Jamie’s words that night: “I pushed Throwing Wood 3.2 to App Store and it is already up for distribution!” And: “This it the first version that really pulls in all the concepts I wanted to put into this Kubb game!” ([his post](https://www.thingelstad.com/2026/12/18/i-pushed-throwing-wood-to.html)). [The words the App Store shows for 3.2.0](/artifacts/kubb-throwing-wood-iphone/app-store-3.2.0.md/) are his too.

Apple released version 3.3.0, build 1031, on December 24, for iPhone, iPad and Apple TV ([the pull request](https://github.com/jthingelstad/throwingwood-web/pull/935)). [Version 3.3](/artifacts/kubb-throwing-wood-iphone/whats-new-3.3.0.png/) has Sign in with Apple and Kubb Stacking, and VoiceOver can throw in practice ([the pull request](https://github.com/jthingelstad/throwingwood-apple/pull/402)). [The App Store’s What’s New](/artifacts/kubb-throwing-wood-iphone/app-store-3.3.0.md/) was drafted by an agent at Jamie’s request, and he approved it on December 23.

The same morning the app’s main branch became version 4.0 ([the pull request](https://github.com/jthingelstad/throwingwood-apple/pull/468)). It follows [the web’s 4.0](/posts/kubb-throwing-wood-web-4-0-0/): the hand, the three game modes and the same languages. Build 1038 was sent for Beta App Review early on December 26, for iPhone and iPad, Apple TV and the Mac, the first 4.0 for outside testers ([the notes](https://github.com/jthingelstad/throwingwood-apple/blob/5686dbca/docs/DISTRIBUTION.md)). The next day the app took the engine’s [physics in C](/posts/kubb-engine-physics-in-c/), and Metal began to draw the pitch ([the pull request](https://github.com/jthingelstad/throwingwood-apple/pull/558)). On an iPhone 16 Pro a whole game against a bot used 8.4 percent of the battery an hour, where the old renderer used 16.5 ([the measurements](/artifacts/kubb-throwing-wood-iphone/the-gpu-draws-the-pitch.md/)). Version 4 reached the App Store on December 29 on Apple TV, and on December 30 on iPhone and iPad, as [4.3.5](/posts/kubb-throwing-wood-iphone-4-3-5/).

Its bundle id is `com.throwingwood.app`, at the game’s own domain, and its privacy page is [on throwingwood.com](https://throwingwood.com/privacy/). Every upload to TestFlight, and the App Store, is Jamie’s call. Each build and release is in [the posts](#posts) below, with its pictures.
