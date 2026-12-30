---
title: 'Kubb: Throwing Wood for iPhone'
summary: 'Kubb: Throwing Wood as a native iPhone app, begun on November 17, 2026. It runs the Kubb Engine in Lua with musl’s math built in, so its throws match the web game’s hash for hash, and it plays on the same pitches. Since November 19 it plays on an iPad too. It has been in the App Store since November 24, 2026, when Apple approved version 1.0.0. Since December 2 the same project also builds an app for Apple TV and a game for Apple Vision Pro. Version 2.0.0, in the App Store since December 7, throws with one timed move. Version 3.2.0, in the App Store since December 18 for iPhone, iPad and Apple TV, has accounts, pitches that last, badges, chips and emotes, and the timed throw of engine 3.2. It reached Apple Vision Pro on December 21, the day work on that app was frozen. Version 3.3.0, in the App Store since December 24, has Sign in with Apple and Kubb Stacking. Version 4 has been with testers since December 26, on a Mac as well, and since December 27 Metal draws its pitch.'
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
    caption: Captures of the app in the iOS simulator on an iPhone 16e, from the pictures its repository keeps for review, with a match made up for them, on November 17 to 19, 2026. You and CPU, Maple and Birch are the pictures’ own names.
  - id: ipad-pictures
    title: On an iPad
    caption: Captures of the app in the simulator on an iPad mini and an iPad Pro 13-inch, full screen, from the pictures its repository keeps for review, with a match made up for them, on November 19, 2026. You and CPU are the pictures’ own names.
  - id: reels-and-0-3
    title: A highlight reel, and version 0.3
    caption: Captures of the app in the iOS simulator on an iPhone 16e, from the pictures its repository keeps for review, with matches made up for them. The reel card is from the night of November 19, 2026, and in TestFlight since build 113; the other three are version 0.3 on engine 0.9.0, on the app’s main branch on November 20 and uploaded to TestFlight that afternoon as build 132. You, CPU, North and South are the pictures’ own names.
  - id: scenes-0-4
    title: Night and Neon, in version 0.4
    caption: Captures of the app in the iOS simulator on an iPhone 16e, from the pictures its repository keeps for review, with a match made up for it, on the evening of November 20, 2026, at version 0.4, which testers have had since build 144. You and CPU are the pictures’ own names.
  - id: version-0-5
    title: Settings and watching, in version 0.5
    caption: Captures of the app in the iOS simulator on an iPhone 16e, from the pictures its repository keeps for review, on the night of November 20, 2026, from version 0.5 on the app’s main branch, which is in no TestFlight build yet. Maple, Rowan and Birch are the pictures’ own names, and the open pitches were made up for them.
  - id: app-store
    title: In the App Store
    caption: The app’s icon and five of the pictures its repository keeps for the App Store, taken in the iOS simulator on an iPhone 17 Pro Max, with matches made up for them. Four were retaken for version 1.1.0 on November 27, 2026, and the Tournament picture is from November 29. Brave Birch is the pictures’ own name.
  - id: version-1-9-0
    title: 'Version 1.9.0, and the Apple TV'
    caption: Five of the ten pictures the app’s repository keeps for the App Store at version 1.9.0, taken in the iOS simulator on an iPhone 17 Pro Max on December 2, 2026, with matches made up for them, and the Apple TV app’s Top Shelf picture, written by the app’s own icon tool that day. Brave Birch and Sleepy Oak are the pictures’ own names.
  - id: version-2-0-0
    title: Version 2.0.0
    caption: Four of the pictures the app’s repository keeps for the App Store at version 2.0.0, taken in the iOS simulator on an iPhone 17 Pro Max on December 6, 2026, with matches made up for them. Brave Birch is the pictures’ own name.
  - id: version-3-0-0
    title: 'Version 3.0.0, with testers'
    caption: 'Files from the app’s repository on December 10, 2026, as they are there: the words drafted for the App Store, and the three bot pictures the app carries.'
  - id: version-3-0-polish
    title: 'Pick a pitch, the Backyard and the opening'
    caption: 'Two captures of version 3.0.0 in the iOS simulator on an iPhone 16e, from the pictures its repository keeps for review, taken late on December 11, 2026, with pitches made up for them, and the title art of the opening from December 14. Brave Birch is the pictures’ own name.'
  - id: version-3-2-0
    title: 'Version 3.2.0, with testers'
    caption: 'Three of the thirty pictures the app’s repository keeps for the App Store at version 3.2.0, taken in the iOS simulator on an iPhone 17 on December 17, 2026, with a match made up for them. Brave Birch is the pictures’ own name.'
  - id: app-store-3-2
    title: '3.2 in the App Store, and a Mac'
    caption: 'The app’s entry on What’s new at throwingwood.com as it read on December 22, 2026, and two parts of the notes in the app’s repository as they stood on December 21, cut out of longer files.'
  - id: app-store-3-3
    title: '3.3 in the App Store'
    caption: 'Version 3.3.0 as Apple released it on December 24, 2026: the app’s entry on What’s new at throwingwood.com, and the What’s New text the App Store shows.'
  - id: version-4-testers
    title: 'Version 4, with testers'
    caption: 'A section cut out of the app’s notes on drawing, as it stood at the commit build 1084 was made from on December 28, 2026.'
artifacts:
  - file: aim-clock.png
    bundle: review-pictures
    title: Aiming, with the clock
    caption: The first turn of a match against the computer. The clock is the meter, wound back on the left and stopped on the blue mark, with ARC and SIDE VIEW on one side of it and TILT and STAND on the other.
    date: '2026-11-19'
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
  - file: stand.png
    bundle: review-pictures
    title: STAND
    caption: The plate shows the throwing line from above with a ring where the thrower stands. Dragging it moves the thrower, and the caption says where to, 1.5 meters right and 2.1 back here.
    date: '2026-11-19'
  - file: on-its-side.png
    bundle: review-pictures
    title: On its side
    caption: The phone turned on its side lays the match out as the web’s wide screen. TILT, STAND, ARC and SIDE VIEW sit at the far edge for the left hand, and the clock low on the right for the throwing hand.
    date: '2026-11-19'
  - file: raise-by-touch.png
    bundle: review-pictures
    title: Raising by touch
    caption: A fallen field kubb being raised. Touch it, or drag it toward an end, to stand it there; AUTO lets the engine choose, and the menu’s Raising does it for the rest of the game.
    date: '2026-11-19'
  - file: score-sheet.png
    bundle: review-pictures
    title: The score sheet
    caption: A finished match against the computer in Planet Kubb Notation, written by the engine. Each team here is one player, so the throws carry no player’s name.
    date: '2026-11-19'
  - file: pitch-lobby.png
    bundle: review-pictures
    title: A pitch lobby
    caption: A shared pitch at its own throwingwood.com link, with SHARE and COPY to send it, a team each side, and the match’s surface, opening, raising, wind and kubbs.
    date: '2026-11-17'
  - file: send-feedback.png
    bundle: review-pictures
    title: Send feedback
    caption: The card that sends a report about a throw that looked wrong, or anything else, in one box. It says what goes with it, and that it is kept privately.
    date: '2026-11-19'
  - file: ipad-upright.png
    bundle: ipad-pictures
    title: An iPad mini, upright
    caption: The first turn of a match against the computer on an iPad mini held upright. It is the phone’s upright layout with more pitch around it, the clock in the middle, ARC and SIDE VIEW on one side and TILT and STAND on the other.
    date: '2026-11-19'
  - file: ipad-on-its-side.png
    bundle: ipad-pictures
    title: An iPad Pro 13-inch, on its side
    caption: The first turn again, on an iPad Pro 13-inch on its side, in the web’s wide layout. The clock grows with the screen, low on the right for the throwing hand, and TILT, STAND, ARC and SIDE VIEW sit at the far left with the minimap beside them.
    date: '2026-11-19'
  - file: ipad-linear-left.png
    bundle: ipad-pictures
    title: The linear meter on the left
    caption: An iPad mini on its side with the linear meter chosen at the left edge, at its full length, and the plan’s controls mirrored to the far right.
    date: '2026-11-19'
  - file: ipad-punishment-kubb.png
    bundle: ipad-pictures
    title: A punishment kubb
    caption: Placing a punishment kubb on an iPad Pro 13-inch on its side. The card keeps the web’s width in the corner instead of stretching across the screen; drag or tap a spot clear of the red circles, then PLACE IT.
    date: '2026-11-19'
  - file: highlight-reel.png
    bundle: reels-and-0-3
    title: A highlight reel
    caption: 'The card for a finished match’s reel, playing it: TURN 33, “NORTH’S KUBB IS OUT TWICE: SOUTH PUTS IT AT THE BACK”, with the match’s link, SHARE, COPY LINK and BACK.'
    date: '2026-11-19'
  - file: computer-level.png
    bundle: reels-and-0-3
    title: The computer’s level, for the match
    caption: 'Play the computer on version 0.3. Computer level is a row of the match, beside surface, opening, raising, wind and kubbs, and the player’s own level is one line above it: “Throwing at Club. Change in Settings.”'
    date: '2026-11-20'
  - file: tilt-slider.png
    bundle: reels-and-0-3
    title: A slider that stops anywhere
    caption: TILT 10R, a value between the ticks, and ARC 32°, with the hint TILT LEANS THE BATON TO STEER IT THROUGH A GROUP.
    date: '2026-11-20'
  - file: menu-0.3.png
    bundle: reels-and-0-3
    title: The match menu, and its version
    caption: Your level, sound, haptics, the meter and its side, then SEND FEEDBACK, SCORE SHEET, HOME, RESIGN and BACK TO MATCH. At the foot, Throwing Wood 0.3 (0.9.0), then build 129, then “Also plays 0.8.2, 0.7.4”.
    date: '2026-11-20'
  - file: night-aim.png
    bundle: scenes-0-4
    title: Aiming at Night
    caption: The first turn of a match against the computer at Night, under a full moon and stars. The baselines glow pale green, the king is lit at the center, and the clock, the sliders and the score bar are dark to match.
    date: '2026-11-20'
  - file: neon-flight.png
    bundle: scenes-0-4
    title: A baton in Neon
    caption: A baton in flight in Neon, a white outline over a black world on a grid of faint blue lines, toward base kubbs edged in violet, with the king in pink. SKIP is low on the right.
    date: '2026-11-20'
  - file: scene-row.png
    bundle: scenes-0-4
    title: The Scene row
    caption: 'Play the computer, its card dark in the night scene. Scene: Night is the last row, under Computer level, Surface, Opening, Raising, Wind and Kubbs.'
    date: '2026-11-20'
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
  - file: app-icon.png
    bundle: app-store
    title: The app’s icon
    caption: The king’s crown on grass, the app’s icon as its repository keeps it, 1,024 pixels square.
    date: '2026-11-29'
    source: https://github.com/jthingelstad/throwingwood-ios/blob/main/ThrowingWood/Assets.xcassets/AppIcon.appiconset/AppIcon.png
  - file: store-aim.png
    bundle: app-store
    title: Aiming, in the Park
    caption: '“TURN 9 · BATON 1 OF 6 · 4 FIELD KUBBS”, with Brave Birch to throw and the count at 3 and 7. The dial reads FLICK! and 4 M, with ARC 7°, TILT 0 and STAND beside the pitch.'
    date: '2026-11-27'
    source: https://github.com/jthingelstad/throwingwood-ios/blob/main/docs/store/iphone-17-pro-max-1-aim.png
  - file: store-techno.png
    bundle: app-store
    title: Techno
    caption: 'Turn 1, baton 1 of 2, the count at 5 and 5, on a grid of neon light, with SKIP at the lower right.'
    date: '2026-11-27'
    source: https://github.com/jthingelstad/throwingwood-ios/blob/main/docs/store/iphone-17-pro-max-2-techno.png
  - file: store-camping.png
    bundle: app-store
    title: Camping, at night
    caption: 'Turn 1, baton 1 of 2, under stars with a full moon on the horizon. The pitch’s lines glow, the king is lit at the center line, and a thrown baton trails sparks.'
    date: '2026-11-27'
    source: https://github.com/jthingelstad/throwingwood-ios/blob/main/docs/store/iphone-17-pro-max-3-camping.png
  - file: store-drive.png
    bundle: app-store
    title: 'Black & White, in slow motion'
    caption: 'Turn 9 in the Black & White scene, the count at 3 and 7, with SLOW MOTION shown as the baton goes in.'
    date: '2026-11-27'
    source: https://github.com/jthingelstad/throwingwood-ios/blob/587f6f1ee0355201412ef08bb25c7875cdb602e3/docs/store/iphone-17-pro-max-7-drive.png
  - file: store-tournament.png
    bundle: app-store
    title: The Tournament
    caption: 'Turn 1, baton 1 of 2, a baton in the air on a tournament pitch. Numbered cards stand at the corners, more pitches are marked out beyond it, and a red and white tent is at the right.'
    date: '2026-11-29'
    source: https://github.com/jthingelstad/throwingwood-ios/blob/main/docs/store/iphone-17-pro-max-5-tournament.png
  - file: store-1.9.0-double.png
    bundle: version-1-9-0
    title: 'A double, in slow motion'
    caption: '“TURN 9 · BATON 1 OF 6 · 4 FIELD KUBBS” in the Park, with Brave Birch throwing and the count at 3 and 7. Under SLOW MOTION one baton takes two field kubbs down, and the picture says KLAK KLAK!'
    date: '2026-12-02'
    source: https://github.com/jthingelstad/throwingwood-ios/blob/8d8661d17d1d64ac54c75a7679863b1f9c21b9cb/docs/store/iphone-17-pro-max-2-double.png
  - file: store-1.9.0-online.png
    bundle: version-1-9-0
    title: 'Watching a friend throw, online'
    caption: '“TURN 1 · BATON 2 OF 2” and “Sleepy Oak throws”, with the count at 5 and 4. A card reads “1 DOWN” over POWER ON, ARC ON, STEADY and STRAIGHT, HOLLER is beside it, a dashed arc marks the throw, and the clock is faded under the word WATCH.'
    date: '2026-12-02'
    source: https://github.com/jthingelstad/throwingwood-ios/blob/8d8661d17d1d64ac54c75a7679863b1f9c21b9cb/docs/store/iphone-17-pro-max-3-online.png
  - file: store-1.9.0-mars.png
    bundle: version-1-9-0
    title: Mars
    caption: 'Aiming on Mars, the clock wound back to FLICK! and 4 M, with ARC 7°, TILT 0 and STAND beside the pitch, and long shadows on the red ground.'
    date: '2026-12-02'
    source: https://github.com/jthingelstad/throwingwood-ios/blob/8d8661d17d1d64ac54c75a7679863b1f9c21b9cb/docs/store/iphone-17-pro-max-6-mars.png
  - file: store-1.9.0-court.png
    bundle: version-1-9-0
    title: The Court
    caption: '“TURN 1 · BATON 1 OF 2” on the Court, with the count at 5 and 5. A baton is in the air over the blue mat, low boards run round the floor, the king stands in a white circle and SKIP is at the foot.'
    date: '2026-12-02'
    source: https://github.com/jthingelstad/throwingwood-ios/blob/8d8661d17d1d64ac54c75a7679863b1f9c21b9cb/docs/store/iphone-17-pro-max-7-court.png
  - file: store-1.9.0-snow.png
    bundle: version-1-9-0
    title: Snow
    caption: 'A baton drives into a row of field kubbs with blue tops in falling snow, in slow motion, and the picture says TOK! Pines and a birch stand behind the pitch, whose lines are blue.'
    date: '2026-12-02'
    source: https://github.com/jthingelstad/throwingwood-ios/blob/8d8661d17d1d64ac54c75a7679863b1f9c21b9cb/docs/store/iphone-17-pro-max-8-snow.png
  - file: tv-top-shelf.png
    bundle: version-1-9-0
    title: 'The Apple TV app’s Top Shelf picture'
    caption: 'The picture an Apple TV shows across the top of its home screen when the app is chosen, 2,320 pixels by 720: the king’s crown, close up, on the Park’s grass under a pale sky.'
    date: '2026-12-02'
    source: https://github.com/jthingelstad/throwingwood-ios/blob/8d8661d17d1d64ac54c75a7679863b1f9c21b9cb/ThrowingWoodTV/Assets.xcassets/App%20Icon%20%26%20Top%20Shelf%20Image.brandassets/Top%20Shelf%20Image%20Wide.imageset/TopShelfImageWide%401x.png
  - file: store-2.0.0-meter.png
    bundle: version-2-0-0
    title: The timed throw
    caption: 'Turn 9, baton 1 of 6, with 4 field kubbs, in the Park: Brave Birch aims at a group of field kubbs by the centre line. The bar beside the aim circle has a yellow block near its top, and the knob at its foot reads “Fling! · 4 m”. ARC 7° and TILT 0 are at the lower left, and the score boxes read 3 and 7.'
    date: '2026-12-06'
    source: https://github.com/jthingelstad/throwingwood-ios/blob/1b9660737e616b2109a92ef1d2e6c8b891b92c19/docs/store/iphone-17-pro-max-1-meter.png
  - file: store-2.0.0-beach.png
    bundle: version-2-0-0
    title: The Beach
    caption: 'A baton in flight over the sand, upright, with its shadow on the ground ahead of it. The sea and three gulls are behind the far baseline’s kubbs, and the king stands at the left edge. Turn 1, baton 1 of 2, 5 and 5, with SKIP at the lower left.'
    date: '2026-12-06'
    source: https://github.com/jthingelstad/throwingwood-ios/blob/1b9660737e616b2109a92ef1d2e6c8b891b92c19/docs/store/iphone-17-pro-max-3-beach.png
  - file: store-2.0.0-camping.png
    bundle: version-2-0-0
    title: 'Camping, with sparks'
    caption: 'The same throw at the campsite at night. The pitch’s lines glow, the king is lit gold, and the baton leaves a trail of sparks behind it. Dark pines stand under a few stars.'
    date: '2026-12-06'
    source: https://github.com/jthingelstad/throwingwood-ios/blob/1b9660737e616b2109a92ef1d2e6c8b891b92c19/docs/store/iphone-17-pro-max-4-camping.png
  - file: store-2.0.0-tournament.png
    bundle: version-2-0-0
    title: 'The Tournament, with a pitch beyond'
    caption: 'The same throw at the Tournament: mown stripes, kubbs with blue tops and red and white bands, and a king with a star on its crown. Beyond the far baseline is another pitch with its own kubbs and king, flags on poles, a red and white tent and small signs with pitch numbers.'
    date: '2026-12-06'
    source: https://github.com/jthingelstad/throwingwood-ios/blob/1b9660737e616b2109a92ef1d2e6c8b891b92c19/docs/store/iphone-17-pro-max-9-tournament.png
  - file: listing-3.0.0.md
    bundle: version-3-0-0
    title: 'The App Store words for 3.0.0, as drafted'
    caption: 'The description, promotional text, keywords and What’s New written for version 3.0.0 on iPhone and iPad, Apple TV and Apple Vision Pro, with a table of where in the code each claim is true. The file calls them drafts for Jamie, not yet in App Store Connect, and carries a line of his.'
    date: '2026-12-10'
    source: https://github.com/jthingelstad/throwingwood-ios/blob/feb0e099ec90e3dbeedd2635c6a91efc8dff0370/docs/store/LISTING.md
  - file: bot-beginner.png
    bundle: version-3-0-0
    title: Beginner Bot
    caption: 'The picture beside a Beginner Bot’s name on a pitch: a plain kubb standing over a baton on the Park’s grass, in a pale ring.'
    date: '2026-12-10'
    source: https://github.com/jthingelstad/throwingwood-ios/blob/574fbc047d2021487b25a83d0b687665338c5ad5/ThrowingWoodKit/Sources/KubbRenderer/Art/bots/bot-beginner-512.png
  - file: bot-club.png
    bundle: version-3-0-0
    title: Club Bot
    caption: 'A Club Bot’s picture: the same kubb and baton on grass, the kubb with a blue top, white stars and red stripes, in a gold ring.'
    date: '2026-12-10'
    source: https://github.com/jthingelstad/throwingwood-ios/blob/574fbc047d2021487b25a83d0b687665338c5ad5/ThrowingWoodKit/Sources/KubbRenderer/Art/bots/bot-club-512.png
  - file: bot-pro.png
    bundle: version-3-0-0
    title: Pro Bot
    caption: 'A Pro Bot’s picture: a kubb with a pale top and a dark starred band over a baton on Mars’s red ground, in a black ring.'
    date: '2026-12-10'
    source: https://github.com/jthingelstad/throwingwood-ios/blob/574fbc047d2021487b25a83d0b687665338c5ad5/ThrowingWoodKit/Sources/KubbRenderer/Art/bots/bot-pro-512.png
  - file: pick-a-pitch.png
    bundle: version-3-0-polish
    title: 'Pick a pitch'
    caption: 'The app’s first screen in 3.0.0. The Backyard is on top, then Frosty Lantern, Kelp Cove with a PIN, Clubhouse Green, Red Dust Club, a pitch that shows only its tag, Cup Final with 40 watching and Sapling Meadow.'
    date: '2026-12-11'
    source: https://github.com/jthingelstad/throwingwood-ios/blob/a6a28ff38118220f7b14a8b0dc0e767742e09272/docs/review/iphone-16e-home.png
  - file: backyard-lobby.png
    bundle: version-3-0-polish
    title: 'The Backyard’s lobby'
    caption: 'A game against bots on the phone itself. Team A has Brave Birch, throwing on Standard, and Add a bot. Team B has a Club Bot with its level to set. SIDES goes from 1 v 1 to 6 v 6, with CHANGE SCENE above and PLAY at the foot.'
    date: '2026-12-11'
    source: https://github.com/jthingelstad/throwingwood-ios/blob/a6a28ff38118220f7b14a8b0dc0e767742e09272/docs/review/iphone-16e-options.png
  - file: opening-art.png
    bundle: version-3-0-polish
    title: 'The King and two kubbs'
    caption: 'The picture the app opens on: THROWING WOOD in cream and gold letters, with the king leaning in at the left and two kubbs at the right. They trade a look before it fades into the list of pitches.'
    date: '2026-12-14'
    source: https://github.com/jthingelstad/throwingwood-ios/blob/7f5b4bab068162d270b66e49bab3d91c7701cc3d/ThrowingWoodKit/Sources/KubbRenderer/Opening.png
  - file: store-3.2.0-meter.png
    bundle: version-3-2-0
    title: 'Throw, power, release'
    caption: 'Brave Birch against Team B in the Park, turn 9, the first of six batons, with four field kubbs standing in a row near the middle line. 1 THROW is lit over 2 POWER and 3 RELEASE. The bar at the right has a yellow mark and a ring at 4 M, ARC is 7° and TILT 0, and the wide button reads THROW.'
    date: '2026-12-17'
    source: https://github.com/jthingelstad/throwingwood-ios/blob/6bea8f28f75208cc082f08c24c4f03820daf3470/docs/store/iphone-17-1-meter.png
  - file: store-3.2.0-double.png
    bundle: version-3-2-0
    title: 'KLAK, KLAK!'
    caption: 'The baton of that throw, shown in SLOW MOTION from the side. It stands on its end against the first of the four field kubbs, which tips back, under two yellow bursts, KLAK and KLAK!. SKIP is at the lower left.'
    date: '2026-12-17'
    source: https://github.com/jthingelstad/throwingwood-ios/blob/6bea8f28f75208cc082f08c24c4f03820daf3470/docs/store/iphone-17-2-double.png
  - file: store-3.2.0-snow.png
    bundle: version-3-2-0
    title: 'The same throw in Snow'
    caption: 'The same turn on the Snow pitch, with blue lines on white ground, pines behind and flakes falling. The baton meets the first kubb under a KLAK and a round white burst, with three puffs of snow at its foot. The kubbs here wear dark blue tops.'
    date: '2026-12-17'
    source: https://github.com/jthingelstad/throwingwood-ios/blob/6bea8f28f75208cc082f08c24c4f03820daf3470/docs/store/iphone-17-8-snow.png
  - file: whats-new-3.2.0.png
    bundle: app-store-3-2
    title: 'iPhone 3.2.0, on the App Store'
    caption: 'The entry on What’s new: iPhone 3.2.0, “On the App Store, build 908, engine 3.2.0.” Four lines follow: a free account that keeps a name, earns badges and chips and spends chips on emotes, pitches picked from one list, new throws where the release says early, on time or late, and “The Apple TV gets 3.2 too.”'
    date: '2026-12-22'
    source: https://throwingwood.com/changelog/#iphone-3.2.0
  - file: mac-3.3.0.md
    bundle: app-store-3-2
    title: 'The Mac build'
    caption: 'The Mac section of the app’s notes on distribution. The Mac app is the iPhone and iPad app built through Mac Catalyst, with the same account and engine and a sandbox of its own, and it goes to internal testers only. It lists the keys: Space or Return for THROW, POWER and RELEASE, arrows to aim, W A S D to move, R and F for arc, Q and E for side. A controller plays it too, and Command-comma opens Settings.'
    date: '2026-12-21'
    source: https://github.com/jthingelstad/throwingwood-apple/blob/495e5f14/docs/DISTRIBUTION.md
  - file: vision-pro-frozen.md
    bundle: app-store-3-2
    title: 'The Vision Pro app, frozen'
    caption: 'The top of the notes on the Vision Pro app. A note dated December 21, 2026 says it is frozen: no further work and no builds, with the code left as it is. Under it the notes say the headset app draws the engine’s session in RealityKit, and that a hand’s pull, or three presses of THROW, makes the same throw the iPhone sends.'
    date: '2026-12-21'
    source: https://github.com/jthingelstad/throwingwood-apple/blob/495e5f14/docs/VISIONOS.md
  - file: app-store-3.2.0.md
    bundle: app-store-3-2
    title: 'The App Store’s words for 3.2.0'
    caption: 'The file in the app’s repository that holds the words the App Store shows, as it stood when 3.2.0 was sent for review on December 18, 2026, with the three notes for App Review cut out. It has the name and subtitle, and for iPhone and iPad and for Apple TV the promotional text, the description, the keywords and What’s New in 3.2.0. The Vision Pro’s words are mostly those of 2.0.0. Each field says whose words it holds, and most say Jamie’s, from December 18.'
    date: '2026-12-18'
    source: https://github.com/jthingelstad/throwingwood-apple/blob/1b59967d/docs/store/APP-STORE-TEXT.md
  - file: whats-new-3.3.0.png
    bundle: app-store-3-3
    title: 'iPhone 3.3.0, on the App Store'
    caption: 'Three entries on What’s new for December 24. Web 3.3.0 says Throwing Wood 3.3 is in the App Store for iPhone, iPad and Apple TV, and that 3.2 still plays online. iPhone 3.3.0 reads “On the App Store, build 1031, engine 3.3.4.” Four lines follow: Sign in with Apple, Kubb Stacking in the options for the Backyard or a pitch of your own, bots that send emotes with a throw that still counts when the connection drops, and “The Apple TV gets 3.3 too.” Friends on 3.2 can still join, but Kubb Stacking needs everyone on 3.3. Under them is Web 3.2.83.'
    date: '2026-12-25'
    source: https://throwingwood.com/changelog/#iphone-3.3.0
  - file: app-store-3.3.0.md
    bundle: app-store-3-3
    title: 'The App Store’s What’s New for 3.3.0'
    caption: 'Two fields cut from the file in the app’s repository that holds the words the App Store shows, as it stood at the tag for 3.3.0: What’s New in 3.3.0 for iPhone and iPad, 913 characters, and for Apple TV, 423. Each is marked approved by Jamie on December 23, 2026, as an agent drafted it at his request. The sections keep the file’s own headings, which still say 3.2.0, the version whose other words 3.3.0 kept.'
    date: '2026-12-23'
    source: https://github.com/jthingelstad/throwingwood-apple/blob/94665a79/docs/store/APP-STORE-TEXT.md
  - file: the-gpu-draws-the-pitch.md
    bundle: version-4-testers
    title: 'The GPU draws the pitch'
    caption: 'A section cut from the app’s notes on drawing. Every pitch on iPhone, iPad, Mac and Apple TV is drawn by Metal, with one painter for it and for Core Graphics, and the old renderer is kept behind a switch. A table from a Mac mini M4 on December 27 sets Lua physics, C physics and C physics with Metal side by side over six kinds of play. A second, from an iPhone 16 Pro on December 28, gives the battery used in an hour: a whole game against a bot, 16.5 percent with the old renderer and 8.4 with Metal, and Kubb 99 with eight lanes, 42.5 and 16.5. Memory in Kubb 99 is higher with Metal.'
    date: '2026-12-28'
    source: https://github.com/jthingelstad/throwingwood-apple/blob/5686dbca/docs/RENDER.md
---

Kubb: Throwing Wood for iPhone is the game Jamie began on the Playdate, made for a phone. It plays practice, a match against the computer, and matches on a shared pitch with friends, and a phone and a browser can play opposite sides of the same match. At the end of a match the score sheet is there in [Planet Kubb Notation](/things/planet-kubb-score/), with a rematch a button away.

It is native, written in Swift, but the game in it is not new code. It runs [the Kubb Engine](/things/kubb-engine/), the same Lua the [Playdate game](/things/kubb-throwing-wood/) and [the game on the web](/things/kubb-throwing-wood-web/) run, copied in from a tagged release. For a phone and a browser to share a match, every throw has to land in the same place on both, to the last bit. The web’s Lua runs in WebAssembly with musl’s math library, and Apple’s differs from it in the last digit on some numbers, so the app compiles musl’s math into its own Lua and uses nothing of Apple’s for it. Its tests play the engine’s golden matches and check every hash.

It was begun on November 17, 2026, the day the engine came out of the Playdate game. That day it ran the engine natively, hash for hash with the web, and played practice throws; on November 18 it played a whole match against the computer, started, joined and watched pitches online, opened pitch links, and knocked wood with sound and haptics. The same day it went into TestFlight with a small group of testers.

On November 19 it took on, alongside the web game, the controls the two now share. The meter is the player’s choice, the clock or a linear meter at either edge, and a finger turning either one no longer has to cover it. A player who is stuck is shown the throw on the meter itself. ARC and TILT are sliders, STAND replaced WALK, a kubb is raised by touching it, AUTO ALL raises the rest of a turn’s and the menu’s Raising the rest of the game’s, and Send Feedback takes any kind of feedback. The score sheet names a player only on a team of more than one. And the phone can be turned on its side. Jamie, that day: “Given we have a widescreen view for web, can we extend that to support iPhone rotated display?” And: “in landscape the tilt, arc, stand controls should be pushed to the left hand side of the screen so the user can control those with the left hand and the throw with the right hand” ([the app’s notes](https://github.com/jthingelstad/throwingwood-ios/blob/main/docs/RENDER.md)). Both are in it.

Later that day it became an iPad app as well. Jamie: “The idea of an iPad version would just be to give us a little bit bigger screen” ([the app’s notes](https://github.com/jthingelstad/throwingwood-ios/blob/main/docs/RENDER.md)). So [the iPad](#artifacts-ipad-pictures) plays the same game, with the same throw and the same cards, and nothing is drawn for it that the phone lacks. The layout goes by the window, not the device: [upright](#artifact-ipad-upright.png) is the phone’s layout, and [on its side](#artifact-ipad-on-its-side.png) or in a resizable window it is the web’s wide one, with TILT, ARC and STAND at the far edge from the meter. An iPad turns all four ways; the iPhone keeps three. On its side the clock takes the web’s rule for its size, so it grows with the screen, while the score sheet, the panels and the feedback card keep the web’s widths instead of stretching, and in a window smaller than the screen the turn rail keeps clear of the window’s own controls. Its tests sweep every window size an iPad can give, and it was checked in the simulator on an iPad mini and an iPad Pro 13-inch. Build 90 took it to the testers that evening; build 80, earlier the same day, had carried the phone on its side and the new controls.

On November 20 the app took on [the highlight reel](#artifact-highlight-reel.png) and the share card. At the end of a match on a shared pitch it can ask for a reel, and a match against the computer can be shared to get a link, a replay and a reel of its own, as on the web. Build 113, with the reels on engine 0.7.4, and then build 121, version 0.2 on engine 0.8.1, passed Apple’s Beta App Review that day and went to the outside testers. Anyone can join them from [the TestFlight link](https://testflight.apple.com/join/rTx8uTn1) on [the game’s iPhone page](https://throwingwood.com/ios/). Build 121 carries engine 0.7 beside 0.8, so it can still open a match begun on 0.7, and its menu shows the version as 0.2 (0.8.1).

Later that day version 0.3 reached the app’s main branch, on engine 0.9.0 with 0.8.2 and 0.7.4 beside it. A player’s own throw level is one setting on the phone, the computer’s level is [an option of the match](#artifact-computer-level.png), and ARC, TILT and SPIN are [sliders that stop anywhere](#artifact-tilt-slider.png), with the engine’s ticks marked. [Its menu](#artifact-menu-0.3.png) reads 0.3 (0.9.0). Build 132 carries it and went to Apple’s Beta App Review that afternoon. It passed at about 12:13 in the morning of November 21 and went to the outside testers.

Version 0.4 reached the main branch on the evening of November 20 and brought scenes, as on the web. A match can be played in the Day, at [Night](#artifact-night-aim.png) under a full moon, or in [Neon](#artifact-neon-flight.png), a black world on a grid of light. Scene is an option of the match: [the last row](#artifact-scene-row.png) of the options for a match against the computer, a row in the lobby for the host, and a row in the practice menu. A scene is a look only and never changes a throw, and the controls take its colours too, “dark mode for the game,” in Jamie’s words ([the app’s guide](https://github.com/jthingelstad/throwingwood-ios/blob/main/AGENTS.md)). Scene and Surface stay two settings. Build 144 carries it. It was uploaded that evening, passed Beta App Review at about 12:21 in the morning of November 21, and went to the outside testers. Its menu reads 0.4 (0.9.0).

Version 0.5 has been on the app’s main branch since late on November 20, and is in no TestFlight build yet. The device’s own settings, Your name, Your level, Sound, Haptics, Meter and Meter side, are together on [one Settings card](#artifact-settings-card.png), reached from home and from inside every match. A match’s options live only with the match: the options card for a match against the computer, the practice menu and the lobby. And it has observer mode, with the same rules as [the web’s](/things/kubb-throwing-wood-web/#artifacts-watching), which came in its version 0.8.0. The Play online card lists [Open games](#artifact-open-games.png), each with JOIN and WATCH. A watcher sees the whole pitch in a wide view, can drag to look around and pinch to zoom, and RESET VIEW goes back to where [a moved view](#artifact-watch-moved.png) began. An observer never throws, never hosts and cannot shout, and between matches [its card](#artifact-watch-card.png) offers JOIN THIS PITCH.

Jamie introduced the game on his blog on November 25, 2026: “I have always thought it would be fun to have a ‘real’ Kubb game to play on my iPhone or online, and I’ve been able to make that a reality!” ([his post](https://www.thingelstad.com/2026/11/25/introducing-kubb-throwing-wood.html)).

Apple approved version 1.0.0, build 260, on November 24, 2026, and it went live in [the App Store](https://apps.apple.com/us/app/kubb-throwing-wood/id6836326990) for iPhone and iPad ([the pull request](https://github.com/jthingelstad/throwingwood-ios/pull/58)). It has seven places to play, [the king’s crown for its icon](#artifact-app-icon.png) with an icon for each place to pick in Settings, and the computer to play from Kid to Pro. Two days earlier, in build 162, its online play had moved with the web’s to the pitch server.

Version 1.1.0, build 294, on engine 1.4.1, took its place in the App Store on November 28 ([the pull request](https://github.com/jthingelstad/throwingwood-ios/pull/74)). A thrower picks Easy, Standard or Hard, which sets how wide the bars on the meter are. A match can start with the throw to go, and the computer’s turn is watched from the player’s own baseline, sped up or skipped. [The pictures for the App Store](#artifacts-app-store) were retaken for it.

Version 1.4.0, build 359, on engine 1.8.1, reached the App Store on November 30 ([What’s new](https://throwingwood.com/changelog/)). It has nine pitches, with boards to bank a baton off on Court and rocks and low gravity on Mars, grass that keeps the marks throws leave, and a finished match’s score sheet shared with Kubb: Pitchside.

On December 2 the app’s repository gained two more apps. One is for Apple TV, and it only watches ([the pull request](https://github.com/jthingelstad/throwingwood-ios/pull/119)). The television starts a pitch and shows its code and a QR code, the players throw on their phones or on the web, and the TV shows the match full screen. A throw that fells two kubbs or more, or the king, is played again at 0.4 of its speed. It can also watch any open game. [Its Top Shelf picture](#artifact-tv-top-shelf.png) is the king’s crown. The other is a game for Apple Vision Pro ([the pull request](https://github.com/jthingelstad/throwingwood-ios/pull/118)). The pitch lies at life size on the floor of the room, 5 meters by 8, or small on a table. A player pinches the baton waiting by the hand, swings underhand and opens the fingers, in a match against the computer or on the practice pitch, in any of the nine scenes. It had no play with friends when it was built. Both carry the iPhone app’s bundle id and share its one App Store record.

Version 1.9.0, build 481, on engine 1.13.0, reached the App Store on December 3 ([What’s new](https://throwingwood.com/changelog/)). It plays online with the web again, which from December 2 ran engines the App Store’s version 1.4.0 did not have. The aim it offers keeps the king out of the line, every pitch is flat, each scene has its own ground, set and sounds, and Direct joins Clock and Linear in Settings. The Apple TV and Apple Vision Pro apps were still in Apple’s review that day ([the pull request](https://github.com/jthingelstad/kubb.thingelstad.xyz/pull/238)). [The pictures for the App Store](#artifacts-version-1-9-0) were taken again on December 2, ten for each of two iPhones and nine for an iPad ([the pull request](https://github.com/jthingelstad/throwingwood-ios/pull/142)). Among them are [a double in slow motion](#artifact-store-1.9.0-double.png), [a friend’s throw watched online](#artifact-store-1.9.0-online.png), [Mars](#artifact-store-1.9.0-mars.png), [the Court](#artifact-store-1.9.0-court.png) and [Snow](#artifact-store-1.9.0-snow.png).

On December 4 the Apple TV app, which until then only showed a pitch, began to play on its own. Its start menu has PRACTICE and PLAY THE COMPUTER, thrown with the Siri Remote: a swipe down on the clickpad pulls, a lift starts the swing and a click releases. A game controller’s right trigger does the same. Before its first throw the TV measures the remote’s lag over 8 sweeps ([the pull request](https://github.com/jthingelstad/throwingwood-ios/pull/149)). The same day a spare iPad gained PITCH DISPLAY, the TV’s screens for a room to watch ([the pull request](https://github.com/jthingelstad/throwingwood-ios/pull/146)).

Version 2.0.0, build 564, on engine 1.13.10, reached the App Store on December 7, for iPhone and iPad ([What’s new](https://throwingwood.com/changelog/)). Its throw is the web’s timed throw, [a pull, a let-go and a tap](#artifact-store-2.0.0-meter.png), and Clock, Linear and Direct are gone ([the pull request](https://github.com/jthingelstad/throwingwood-ios/pull/143)). A match can be the best of 3, 5 or 7, any player can start the next game, and the app keeps a list of its online games. The scenes are fuller, among them [the Beach](#artifact-store-2.0.0-beach.png), [Camping](#artifact-store-2.0.0-camping.png) and [the Tournament](#artifact-store-2.0.0-tournament.png). It went to Apple on the evening of December 6 ([the pull request](https://github.com/jthingelstad/throwingwood-ios/pull/187)). Apple approved the Apple Vision Pro game at 2.0.0 on December 7 as well, and the Apple TV app at 2.0.0 was still in review that day ([the pull request](https://github.com/jthingelstad/kubb.thingelstad.xyz/pull/295)).

Version 2.0.0 for Apple TV, build 565, reached the App Store on December 9, so 2.0.0 is the App Store’s version on all three platforms ([the pull request](https://github.com/jthingelstad/throwingwood-ios/pull/202)).

The rest of that week’s work went to testers. Version 2.1.0 was built on December 8 on engine 2.1.0 with 1.13 beside it, the app now carrying this release’s engine and the last one’s ([the pull request](https://github.com/jthingelstad/throwingwood-ios/pull/189)). By the morning of December 10 version 2.1.2 had the web’s accounts, profiles, house pitches and badges on iPhone and iPad, and its PIN and hollers on the Apple TV as well. That day it became 3.0.0. Build 696, on engine 3.0.2, was uploaded for iPhone and iPad, Apple TV and Apple Vision Pro and sent to Beta App Review that afternoon ([the pull request](https://github.com/jthingelstad/throwingwood-ios/pull/246)). It makes a pitch that lasts, lists Your pitches, shows tags and takes its badges from the server. The Apple TV starts a Quick Pitch with no sign-in, and signs in with a code that a phone confirms ([the pull request](https://github.com/jthingelstad/throwingwood-ios/pull/244)). The Vision Pro game has no online play, so it takes the engine and none of the rest. [The App Store words for 3.0.0](#artifact-listing-3.0.0.md) were drafted the same day. Late that night, after the build, a bot on a pitch got a picture for its level, [Beginner](#artifact-bot-beginner.png), [Club](#artifact-bot-club.png) and [Pro](#artifact-bot-pro.png) ([the pull request](https://github.com/jthingelstad/throwingwood-ios/pull/255)).

The next four days were spent on 3.0.0, with the App Store still at 2.0.0. On December 11 [Pick a pitch](#artifact-pick-a-pitch.png) became the app’s first screen on iPhone and iPad ([the pull request](https://github.com/jthingelstad/throwingwood-ios/pull/257)), and [the Backyard’s lobby](#artifact-backyard-lobby.png) seats a player and bots, up to six a side, each bot at its own level ([the pull request](https://github.com/jthingelstad/throwingwood-ios/pull/260)). Builds 751 and 758 were sent to testers with it on December 12, on iPhone and iPad, Apple TV and Apple Vision Pro ([the pull request](https://github.com/jthingelstad/throwingwood-ios/pull/276)). On December 14 the app’s main branch followed the web. Highlight reels came out ([the pull request](https://github.com/jthingelstad/throwingwood-ios/pull/279)), chips and emotes went in, the app got [an opening](#artifact-opening-art.png) with the king and two kubbs ([the pull request](https://github.com/jthingelstad/throwingwood-ios/pull/286)), and it moved to engine 3.1.0 as version 3.1.0 ([the pull request](https://github.com/jthingelstad/throwingwood-ios/pull/288)).

Version 3.1.0, build 836, on engine 3.1.1, went to testers on December 15, for iPhone and iPad, Apple TV and Apple Vision Pro ([the pull request](https://github.com/jthingelstad/throwingwood-ios/pull/316)). Two days later the app moved to engine 3.2.0 alone as version 3.2.0, hours after the web did ([the pull request](https://github.com/jthingelstad/throwingwood-ios/pull/321)). Build 877 went to testers that night, and the thirty pictures kept for the App Store were taken again from it, among them [the three taps of a throw](#artifact-store-3.2.0-meter.png), [a double in slow motion](#artifact-store-3.2.0-double.png) and [the same throw in Snow](#artifact-store-3.2.0-snow.png) ([the pull request](https://github.com/jthingelstad/throwingwood-ios/pull/326)). The App Store stayed at 2.0.0.

Build 908 followed on December 18 and was sent for App Review at 1:21 that afternoon, Central time, for iPhone and iPad, Apple TV and Apple Vision Pro ([the pull request](https://github.com/jthingelstad/throwingwood-apple/pull/343)). The same day [3.2.0 was in the App Store](#artifact-whats-new-3.2.0.png) for iPhone, iPad and Apple TV, the first version there since 2.0.0 ([Jamie’s post](https://www.thingelstad.com/2026/12/18/i-pushed-throwing-wood-to.html)). It reached Apple Vision Pro on December 21 ([What’s new](https://throwingwood.com/changelog/)).

Jamie’s words that night: “I pushed Throwing Wood 3.2 to App Store and it is already up for distribution!” And: “This it the first version that really pulls in all the concepts I wanted to put into this Kubb game!” ([his post](https://www.thingelstad.com/2026/12/18/i-pushed-throwing-wood-to.html)). [The words the App Store shows for 3.2.0](#artifact-app-store-3.2.0.md) are his too.

On December 20 the project gained [a build for the Mac](#artifact-mac-3.3.0.md), the iPhone and iPad app through Mac Catalyst ([the pull request](https://github.com/jthingelstad/throwingwood-apple/pull/354)). That evening version 3.3.0, build 962, on engine 3.3.0 with 3.2 beside it, went to testers on iPhone and iPad, Apple TV and Apple Vision Pro, and the Mac build went to internal testers ([the pull request](https://github.com/jthingelstad/throwingwood-apple/pull/372)). The next morning [work on the Vision Pro app was frozen](#artifact-vision-pro-frozen.md): it is no longer built, and its code stays ([the pull request](https://github.com/jthingelstad/throwingwood-apple/pull/387)).

Apple released version 3.3.0, build 1031, on engine 3.3.4, on December 24 at about 5:20 in the morning, Central time, for iPhone, iPad and Apple TV ([the pull request](https://github.com/jthingelstad/throwingwood-web/pull/935)). The Vision Pro app stays at 3.2.0. [Version 3.3](#artifact-whats-new-3.3.0.png) has Sign in with Apple, and Kubb Stacking in the options for the Backyard or a pitch of a player’s own. [The App Store’s What’s New](#artifact-app-store-3.3.0.md) was drafted by an agent at Jamie’s request, and he approved it on December 23. The two days before had gone to it: VoiceOver can throw in practice ([the pull request](https://github.com/jthingelstad/throwingwood-apple/pull/402)), and the app’s badge pictures come from the site ([the pull request](https://github.com/jthingelstad/throwingwood-apple/pull/413)).

The same morning the app’s main branch became version 4.0, built until then on a branch of its own, for a beta in TestFlight ([the pull request](https://github.com/jthingelstad/throwingwood-apple/pull/468)). It follows [the web’s 4.0](/things/kubb-throwing-wood-web/#artifacts-version-4-0): the hand, the three game modes and the same languages, on engine 4.1. It has no target for the Vision Pro ([the pull request](https://github.com/jthingelstad/throwingwood-apple/pull/419)). The Mac build was readied for the App Store on that branch as well, with nothing sent to Apple ([the pull request](https://github.com/jthingelstad/throwingwood-apple/pull/439)).

Build 1038 of 4.0.0 was sent for Beta App Review early on December 26, for iPhone and iPad, Apple TV and the Mac, the first 4.0 for outside testers ([the notes](https://github.com/jthingelstad/throwingwood-apple/blob/5686dbca/docs/DISTRIBUTION.md)). The next day the app took the engine’s [physics in C](/things/kubb-engine/#artifacts-version-4-3), and Metal began to draw the pitch ([the pull request](https://github.com/jthingelstad/throwingwood-apple/pull/558)). On an iPhone 16 Pro a whole game against a bot used 8.4 percent of the battery an hour, where the old renderer used 16.5 ([the measurements](#artifact-the-gpu-draws-the-pitch.md)). Version 4.3.4, build 1084, went to internal testers on December 28 ([the pull request](https://github.com/jthingelstad/throwingwood-apple/pull/559)).

Its bundle id is `com.throwingwood.app`, at the game’s own domain, and its privacy page is [on throwingwood.com](https://throwingwood.com/privacy/). Every upload to TestFlight, and the App Store, is Jamie’s call.
