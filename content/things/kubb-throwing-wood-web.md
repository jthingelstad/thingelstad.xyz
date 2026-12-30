---
title: 'Kubb: Throwing Wood on the web'
site_name: 'Kubb: Throwing Wood'
summary: 'The Playdate game Kubb: Throwing Wood in a web browser: a match on a link with friends, a match against the computer, or the practice pitch, thrown with three timed taps in place of the crank. Anyone can watch an open game and move the camera round the pitch. It runs the Kubb Engine, and a phone running the iPhone game can join its pitches. It reached version 1.0.0 on November 22, 2026,. Since December 4 the game itself is at play.throwingwood.com. Since December 8 a player can sign in for a profile and badges, and since December 10 a signed-in player makes pitches that last, each with a tag of its own. Since December 14 matches earn chips, and chips buy emotes. Since December 19 it plays with a controller or a keyboard. Version 4.0.0, on December 24, added three more games beside Kubb, Baseball Kubb, Speed Kubb and Power Kubb, a throw made by a hand, and seven languages. Since December 27 the pitch server plays a shared match itself, and a pitch plays every mode.'
tagline: 'The Playdate Kubb game in a web browser, with friends on one pitch at a link.'
collection: Games
status: active
url: https://throwingwood.com/
started: '2026-11-15'
topics:
  - play
  - agents
sources:
  - kind: website
    url: https://throwingwood.com/
    role: website
  - kind: github
    repository: jthingelstad/throwingwood-web
    role: implementation
  - kind: website
    url: https://throwingwood.com/privacy/
    role: reference
  - kind: website
    url: https://throwingwood.com/changelog/
    role: reference
  - kind: website
    url: https://www.thingelstad.com/2026/11/25/introducing-kubb-throwing-wood.html
    role: reference
  - kind: website
    url: https://weekly.thingelstad.com/archive/356/
    role: reference
  - kind: website
    url: https://weekly.thingelstad.com/archive/357/
    role: reference
connections:
  - to: kubb-engine
    label: runs
    detail: The engine’s core, session and room, copied in from a tagged release byte for byte and checked file by file. The web’s WebAssembly Lua is the reference every other copy of the engine is measured against.
    source: https://github.com/jthingelstad/kubb.thingelstad.xyz
  - to: kubb-throwing-wood
    label: is the Playdate game, in a browser
    detail: The Playdate game’s own Lua core, its geometry, physics, rules, throwing order, computer thrower and notation, runs unchanged in the browser, since November 17, 2026 as the Kubb Engine. Three timed taps stand in for the crank, and the look is the game’s Woodcut in colour.
    source: https://throwingwood.com/
face: tok.png
gadget:
  title: Watch a match
  summary: A kept match from the game on the web, replayed throw by throw from its recorded actions, in a frame from throwingwood.com.
story:
  color: '#3f7a2e'
  introduction: Friends on one pitch, each on their own screen.
  engineering:
    - The Kubb Engine, the Playdate game’s Lua core with a session and a room around it, runs unchanged in the browser, compiled as Lua 5.4 in WebAssembly with wasmoon, so the same throw gives the same result in every browser. It is copied in from a tagged release. For a time the site carried several releases at once, so each match was played, replayed and drawn on the engine it began on. From December 1, 2026, it carried the newest alone, and a match made on an older engine was no longer replayed. Since December 8 it carries more than one again, on December 14 engine 3.1 beside 3.0, 2.1 and 1.13, and a pitch plays on the newest engine every member carries.
    - Since version 3.1.2, on December 14, 2026, a throw is three taps. The first starts the backswing, which runs back at a steady pace by itself, the second stops it and so sets the distance, and the third releases as the ring crosses the solid mark. An early or a late release still throws, and the baton goes where the timing sent it. From version 1.26.0, on December 4, the distance was a pull and letting go started the swing. Before that the crank was a dial, a straight linear meter or, from version 1.19.0, a swipe called Direct, the player’s choice.
    - Since version 4.0.0, on December 24, 2026, the throw is drawn as a hand swinging the baton round a ring, still three taps, THROW, POWER and RELEASE, on engine 4.1, where the computer times its throw on the same hand. The game also plays the engine’s three game modes, Baseball Kubb, Speed Kubb and Power Kubb, each in a place of its own.
    - Since December 27, 2026, a shared match on engine 4.2 or later is played by the pitch server. The pitch’s Durable Object holds the one engine for the match, checks each action, plays the computers, keeps the clock and decides the result. A browser works out its own throw at once on the same engine, then takes the server’s answer. One person against bots, and practice, still run on the device.
    - Since version 4.0.26 the browser runs the engine’s own WebAssembly module, Lua 5.4 with the physics in C, in place of wasmoon. The game and its backend have been TypeScript since December 25, 2026.
    - In a shared match on an engine before 4.2 the browser of whoever throws decides the throw and sends the launch. Every other browser replays it on its own copy of the pitch and checks a hash of the match. While someone aims, the others watch their aim and their dial move.
    - Since November 21, 2026, live play runs on a pitch server on Cloudflare, a Worker with one Durable Object for each pitch and one for the lobby of open games. Until December 27, 2026, it ran no engine and passed on only actions. What it keeps it pushes, signed, to an HTTPS API on AWS, which serves replays and reports. Accounts came on December 8, 2026, and are optional. A player signs in with an email address, and a guest still plays.
    - On engine 1.5.0 and later, each browser checks an action from another player before it applies it, and a match offered by the pitch is rebuilt from its start and its log, never adopted.
    - Since December 8, 2026, a finished pitch match’s result shows on its link only after the server has played the kept replay again on the match’s own engine and reached the same final state.
    - The profile pictures and the badge pictures are not drawn by hand. A tool poses the engine’s own pieces on each scene’s ground, films them with the engine’s camera and draws them with the game’s renderer.
    - The badge list is served. Since version 1.78.0, /badges.json is the newest engine’s list with the server’s own badges laid over it, so a new badge needs no release of the apps.
    - From November 2026 until December 14 a Lambda function played a finished match’s kept replay through the engine and drew its best throws as a video. The videos are gone. The function still plays matches again, to check a result, count badges and write a score sheet.
    - Chips are paid in the same transaction that keeps a player’s seat in a finished match, so a match kept once is paid once. The emotes’ animations and sounds are stored on the site under names made from their contents, and a deploy is refused when one of them is missing.
    - A scene began as a look only, a name the engine kept and never read. Since engine 1.10.0 a scene, its ground and its set are one unit. Everything that draws a match, the game, its replay and the embed, draws it through one stage that takes that name, and a name the browser does not know is drawn as the day.
    - The free camera is an orbit round a point on the pitch, made with the same lookAt arithmetic as the engine’s own camera, so every scene draws through it as through any other. It keeps the wide view’s lens, so closer means the eye moving, and it is off in the thrower’s view, which follows each throw.
    - The site is static, on S3 behind CloudFront, drawn with JavaScript on a canvas, and new screens are written in Preact since December 14, 2026. Since December 4, 2026, the game is at play.throwingwood.com, where it installs as an app and plays the computer and practice with no connection, and the pages about it stay at throwingwood.com.
  stack:
    - Lua 5.4
    - WebAssembly
    - TypeScript
    - JavaScript
    - Preact
    - Cloudflare Workers
    - Durable Objects
    - AWS Lambda
    - CloudFront
  source: https://throwingwood.com/web/
  sourceLabel: Start a pitch
  related:
    - kubb-engine
    - kubb-throwing-wood
    - kubb-throwing-wood-iphone
    - planet-kubb-score
    - planet-kubb
  questions:
    - How do my friends join a match?
    - How is a baton thrown without a crank?
    - Why does every browser see the same throw?
bundles:
  - id: on-the-web
    title: On the web
    caption: Captures of the live site at kubb.thingelstad.xyz on the evening of November 15, 2026, the day it was built.
  - id: made-for-touch
    title: Made for a hand
    caption: Captures of the practice pitch on November 19, 2026, from the site’s code that day, drawn by its own tests and a browser on this page’s behalf, at a phone’s size and a laptop’s. The marks on the meter are a ghost of the throw the game is showing.
  - id: a-home-for-the-game
    title: A home for the whole game
    caption: Captures of the live site on the afternoon of November 20, 2026, at version 0.5.0 (0.9.0), one of them at phone width. The Playdate page was taken later the same afternoon, at version 0.7.0 (0.9.0).
  - id: scenes
    title: Night and Neon
    caption: Captures of the live site in the late afternoon of November 20, 2026, at version 0.7.0 (0.9.0).
  - id: watching
    title: Watching, and the free camera
    caption: Captures of version 0.8.0 (0.9.0) on the night of November 20, 2026, from a match played on a test server, not the live site. The match is the computer against itself, North against South. The open games list is one part of the web game’s page.
  - id: version-1
    title: 'Version 1, and What’s new'
    caption: Captures of the live site on December 1, 2026, at version 1.19.1 (1.9.0). The front page’s capture is cut to the part under its opening.
  - id: nine-scenes
    title: Nine scenes
    caption: Captures of the practice pitch on the live site on December 1, 2026, at version 1.19.1 (1.9.0). Each scene was picked from the practice Menu.
  - id: december-2
    title: 'December 2, in What’s new'
    caption: A capture of the live site’s What’s new page on the evening of December 4, 2026, when its newest entry was dated 2 December 2026.
  - id: one-throw
    title: 'One throw, and an address of its own'
    caption: Captures of the live site on December 8, 2026, at version 1.44.9 (1.13.13). The game is at play.throwingwood.com, and the pages about it are at throwingwood.com.
  - id: players-and-pitches
    title: 'Players, pitches and badges'
    caption: 'Pictures from the game’s pull requests of December 9 and 10, 2026, the sheet of its profile pictures and badge pictures as it stood in the repository on the night of December 10, and the badge list play.throwingwood.com served on December 11.'
  - id: chips-and-emotes
    title: 'Pick a pitch, a new look, chips and emotes'
    caption: 'The game as it stood on December 11 and 14, 2026, at versions 3.0.10 and 3.1.16, with a player made up for the pictures, Brave Birch. The emote sheets are from the game’s repository.'
  - id: home-and-3-2
    title: 'A new home page, and engine 3.2'
    caption: 'Captures of the live sites on December 18, 2026, at version 3.2.17: three parts of the home page at throwingwood.com, and the practice pitch at play.throwingwood.com, with nobody signed in.'
  - id: controllers-and-stacking
    title: 'A controller, Kubb Stacking and a landing spot'
    caption: 'Captures of the game at play.throwingwood.com on December 22, 2026, at version 3.2.67, with nobody signed in. Each shows something added between December 19 and 21. Polite Baobab is the name the game made up for the visit.'
  - id: version-4-0
    title: 'Version 4.0: three more games, and a hand'
    caption: 'Captures of the game at play.throwingwood.com and of What’s new at throwingwood.com on December 25, 2026, the day after version 4.0.0 went live, with nobody signed in and no game of Kubb finished, so the three new modes show their locks.'
  - id: pitch-server
    title: 'Games on the pitch server'
    caption: 'The design from the game’s repository, as it stood on the night of December 27, 2026.'
artifacts:
  - file: home.png
    bundle: on-the-web
    title: Home
    caption: 'KUBB over THROWING WOOD, “The lawn game of wooden blocks and batons, in your browser. Friends on one pitch, each on their own screen.”, and the three ways in: START A PITCH, PLAY THE COMPUTER and PRACTICE.'
    date: '2026-11-15'
  - file: wind-up.png
    bundle: on-the-web
    title: The wind-up
    caption: The practice pitch with the dial dragged back by a mouse, and the flag turned to FLICK! The target circle sits on the middle base kubb, and the minimap is bottom left.
    date: '2026-11-15'
  - file: tok.png
    bundle: on-the-web
    title: TOK!
    caption: The baton from that wind-up knocking a base kubb over, in slow motion, with TOK! bursting off the wood.
    date: '2026-11-15'
  - file: one-down.png
    bundle: on-the-web
    title: One down
    caption: The same throw a moment later, called 1 DOWN, with POWER ON, ARC ON and STEADY under it.
    date: '2026-11-15'
  - file: play-the-computer.png
    bundle: on-the-web
    title: Play the computer
    caption: The card that starts a match against the computer, on its own pitch, with a name, a level, and the match’s surface, opening, raising, wind and set of kubbs.
    date: '2026-11-15'
  - file: lobby-phone.png
    bundle: on-the-web
    title: Pick a side, on a phone
    caption: 'The lobby of a new pitch at its own link, on a phone-sized screen. Pat, a made-up player, has joined Team A in marigold as the host; Team B in violet is empty, so the computer plays that side. Up to six a side.'
    date: '2026-11-15'
  - file: hint-clock-phone.png
    bundle: made-for-touch
    title: The hint, on a phone
    caption: A player who has not managed a throw is shown one on the clock, a ghost of the knob winding back and flicking, and a ghost fingertip on a track round the outside of the ring, where a finger can turn it without covering it. The flag says FLICK!
    date: '2026-11-19'
  - file: hint-linear-phone.png
    bundle: made-for-touch
    title: The hint, on the linear meter
    caption: The same hint on the linear meter at the screen’s edge, the ghost fingertip low on the screen where a finger draws the knob back without covering the track. The flag says FLING!
    date: '2026-11-19'
  - file: hint-clock-mouse.png
    bundle: made-for-touch
    title: The hint, with a mouse
    caption: On a laptop the ghost is a mouse pointer on the clock’s knob.
    date: '2026-11-19'
  - file: phone-on-its-side.png
    bundle: made-for-touch
    title: A phone on its side
    caption: A phone turned on its side gets the wide layout. TILT, STAND, ARC and SIDE VIEW sit at the far edge for one hand, the minimap beside them, and the clock low on the other side for the throwing hand.
    date: '2026-11-19'
  - file: menu.png
    bundle: made-for-touch
    title: The menu
    caption: YOUR LEVEL, METER (Clock or Linear), METER SIDE (Left or Right), SURFACE and SOUND, then HOW TO THROW, SEND FEEDBACK, RULES and HOME. The last line gives the site’s version, its build and the engine it ran when this was taken, 0.5.1; the site went live on engine 0.7.1 later that day.
    date: '2026-11-19'
  - file: landing.png
    bundle: a-home-for-the-game
    title: The front page
    caption: 'KUBB over THROWING WOOD, “Throw sticks of wood at blocks of wood. Knock them all over, then topple the king.”, PLAY NOW, and buttons for the iPhone and Playdate games under it. Further down are three ways to play, a pitch as a link, watching a match again, why it feels right and kubb clubs to find, and the foot of the page reads Version 0.5.0 (0.9.0).'
    date: '2026-11-20'
    source: https://throwingwood.com/
  - file: landing-narrow.png
    bundle: a-home-for-the-game
    title: The front page, narrow
    caption: The top of the same page at 500 pixels wide, with PLAY NOW, IPHONE AND IPAD and PLAYDATE above a TOK! from the game.
    date: '2026-11-20'
    source: https://throwingwood.com/
  - file: web-page.png
    bundle: a-home-for-the-game
    title: The web game’s page
    caption: 'The old home page at its new address, /web/: START A PITCH, who can join, and PLAY THE COMPUTER, WATCH THE COMPUTER and PRACTICE.'
    date: '2026-11-20'
    source: https://throwingwood.com/web/
  - file: practice-0.5.0.png
    bundle: a-home-for-the-game
    title: The practice pitch on 0.5.0
    caption: Five base kubbs, the clock at rest, and the coach line PULL BACK TO THE ORANGE MARK over WIND BACK. TILT and ARC are sliders with the engine’s ticks under them, beside STAND and SIDE VIEW.
    date: '2026-11-20'
    source: https://throwingwood.com/practice/
  - file: playdate-page.png
    bundle: a-home-for-the-game
    title: The Playdate game’s page
    caption: IN DEVELOPMENT, On Playdate, “This is where the game began.”, and GET THE TEST BUILD, beside the game’s reel from the Playdate Simulator, at the first HOW TO PLAY card, THE PITCH. Further down the page are the crank, what there is to play, the download of test build 0.9.7 and the three steps to sideload it.
    date: '2026-11-20'
    source: https://throwingwood.com/playdate/
  - file: night-practice.png
    bundle: scenes
    title: Practice at night
    caption: The practice pitch under a full moon, with hills against a starry sky. The five base kubbs and the baseline glow pale green, the baton is lit at the thrower’s feet, and the clock, the sliders and the buttons are dark to match.
    date: '2026-11-20'
    source: https://throwingwood.com/practice/?scene=night
  - file: neon-practice.png
    bundle: scenes
    title: Practice in Neon
    caption: The same pitch as a black world on a grid of faint blue lines, the baseline a bright cyan line, the kubbs edged in violet light and the baton in pink. The controls take the scene’s cyan.
    date: '2026-11-20'
    source: https://throwingwood.com/practice/?scene=neon
  - file: scene-row.png
    bundle: scenes
    title: The Scene row
    caption: 'The Play the computer card, its last row SCENE: Day, Night and Neon, each with a small picture of its scene. Night is picked, and the card and the pitch behind it already wear it. Nothing was started; the card was only opened.'
    date: '2026-11-20'
    source: https://throwingwood.com/web/
  - file: open-games.png
    bundle: watching
    title: JOIN or WATCH
    caption: 'Open games, “These pitches are open to anyone. Join one and pick a side, or watch a match.”, and one row: 2 of 12 on the pitch, in play, made just now, with JOIN and WATCH.'
    date: '2026-11-20'
    source: https://throwingwood.com/web/
  - file: watch-wide.png
    bundle: watching
    title: The wide view, as it begins
    caption: The whole pitch from high on the sideline, with North to throw. Low on the left is the hint “Drag to look around. Scroll to zoom.”
    date: '2026-11-20'
    source: https://github.com/jthingelstad/kubb.thingelstad.xyz/pull/93
  - file: watch-moved.png
    bundle: watching
    title: The same pitch, moved
    caption: After a drag and a scroll the eye has turned round and come closer, looking along the center line past the king. RESET VIEW is low on the left.
    date: '2026-11-20'
    source: https://github.com/jthingelstad/kubb.thingelstad.xyz/pull/93
  - file: watch-neon-moved.png
    bundle: watching
    title: Moved, in Neon
    caption: The same moved view in Neon, the pitch’s lines in cyan light and the king lit pink at the center.
    date: '2026-11-20'
    source: https://github.com/jthingelstad/kubb.thingelstad.xyz/pull/93
  - file: three-ways-to-start.png
    bundle: version-1
    title: Three ways to start
    caption: 'The front page under its opening. Against the computer: a full match, from Kid to Pro, in nine scenes. With friends: a pitch and its link, up to six a side, Invite only or Open. Just throw: the practice pitch, where nothing counts. Under them, Open games, and “Matches are recorded to help make the game better. Practice is not recorded.”'
    date: '2026-12-01'
    source: https://throwingwood.com/
  - file: whats-new.png
    bundle: version-1
    title: 'What’s new, and what is playing now'
    caption: 'The top of the What’s new page. Under Playing now: the web game at 1.19.1 (1.9.0); the iPhone and iPad app at 1.4.0 on the App Store and in TestFlight; the Playdate game at 1.1.1 (1.4.1); Kubb: Pitchside at 1.0.0 on the App Store; Kubb Engine 1.9.0; and Planet Kubb Notation 2.'
    date: '2026-12-01'
    source: https://throwingwood.com/changelog/
  - file: menu-nine-scenes.png
    bundle: nine-scenes
    title: The nine scenes, in the Menu
    caption: 'The practice Menu: Settings, How to throw and Feedback, then a tile for each scene, Park, Beach, Camping, Tournament, Court, Snow, Black & White, Techno and Mars. Its foot reads “1.19.1 (1.9.0) Also plays 1.8.1, 1.7.0 and 1.5.0”.'
    date: '2026-12-01'
    source: https://throwingwood.com/practice/
  - file: court-practice.png
    bundle: nine-scenes
    title: Court
    caption: The practice pitch on Court, blue and green acrylic with white lines, five base kubbs on the far line and a wall behind them. The dial reads WIND BACK and 8 M under “PULL BACK TO THE STRIPES”, with ARC 22°, TILT 0 and STAND at the left.
    date: '2026-12-01'
    source: https://throwingwood.com/practice/
  - file: snow-practice.png
    bundle: nine-scenes
    title: Snow
    caption: The practice pitch on Snow, with snow falling over drifts, the pitch’s lines in blue and five base kubbs with blue tops on the far line.
    date: '2026-12-01'
    source: https://throwingwood.com/practice/
  - file: mars-practice.png
    bundle: nine-scenes
    title: Mars
    caption: The practice pitch on Mars, red ground with five base kubbs throwing long shadows and a rock lying on the pitch at the left.
    date: '2026-12-01'
    source: https://throwingwood.com/practice/
  - file: whats-new-december-2.png
    bundle: december-2
    title: 'What’s new, under December 2'
    caption: 'The What’s new page under “2 December 2026”. Web 1.25.0, on engine 1.13.0, says “The king is in the way” over the meter while the line to a kubb passes the king. Engine 1.13.0 starts a baton’s circle on the nearest field kubb that can be hit with the king clear, and starts kubbs thrown in half a meter to one side of the middle. Web 1.24.0, on engine 1.12.0, begins under them.'
    date: '2026-12-04'
    source: https://throwingwood.com/changelog/
  - file: play-home.png
    bundle: one-throw
    title: The game’s home screen
    caption: 'play.throwingwood.com as it opens: the title over the Park, with a bench, a lamp post, a picnic blanket and a king on the centre line, and a card that offers PLAY ONLINE, PRACTICE, PLAY THE COMPUTER and WATCH THE COMPUTER. The card’s last line reads “Throwing Wood 1.44.9 (1.13.13)”.'
    date: '2026-12-08'
    source: https://play.throwingwood.com/
  - file: throw-page.png
    bundle: one-throw
    title: How the throw works
    caption: 'The top of the page at throwingwood.com/throw/: “Every throw is your own. How far you pull and when you tap decide where the wood goes.” Under “Pull, let go, tap” are the three moves, pull back for distance, let go to swing, and tap on the solid mark.'
    date: '2026-12-08'
    source: https://throwingwood.com/throw/
  - file: how-to-throw-card.png
    bundle: one-throw
    title: 'How to throw, card 1 of 4'
    caption: The practice pitch in the Park under the first How to throw card, “Pull back for distance”. It says to press on the bar’s knob and pull down into the stripes, or hold Space, and that a deeper pull throws farther. A drawing of the bar is labelled PULL DOWN, over CLOSE, BACK and NEXT.
    date: '2026-12-08'
    source: https://play.throwingwood.com/practice/
  - file: court-neighbours.png
    bundle: one-throw
    title: 'The Court, with a court either side'
    caption: 'The practice pitch on the Court: a teal and blue mat inside low boards, three banners on the far wall, and beyond the boards on each side another court with a kubb standing on it. The bar at the right reads “Pull, let go, tap · 8 m”, and ARC 22° and TILT 0 are at the left.'
    date: '2026-12-08'
    source: https://play.throwingwood.com/practice/?scene=court
  - file: scenes-court-clip.png
    bundle: one-throw
    title: 'The Court, on The nine scenes'
    caption: 'The Court on the page of the nine scenes: a clip of play stopped on its first frame, where Mighty Maple has 2 kubbs standing and the computer 6, in slow motion on turn 5, under the line “Mighty Maple: two kubbs with one baton”. The words under it begin “Indoors, on a foam mat laid over a hard floor”.'
    date: '2026-12-08'
    source: https://throwingwood.com/scenes/#court
  - file: art-contact-sheet.png
    bundle: players-and-pitches
    title: Every profile picture and badge picture
    caption: 'The contact sheet from the game’s art notes. First the 28 profile pictures, a king, a kubb and a baton in each of the nine scenes with Techno’s second kubb, then a bot’s picture for each level. Under them is a picture for each badge, at Beginner, Club and Pro where it has levels, with each badge’s short name beside it. A tool draws every one from the engine’s own pieces and scenes.'
    date: '2026-12-10'
    source: https://github.com/jthingelstad/kubb.thingelstad.xyz/blob/4da8eba15ea2361481ef875d293252d2757f48a2/docs/art/contact-sheet.png
  - file: profile-picture-picker.png
    bundle: players-and-pitches
    title: Picking a profile picture
    caption: 'The picker from the pull request that opened all 28 pictures to every player: three to a row, a king, a kubb and a baton for each scene from Park to Mars, with Camping King chosen and Techno Kubb B last.'
    date: '2026-12-09'
    source: https://github.com/jthingelstad/kubb.thingelstad.xyz/pull/355
  - file: make-a-pitch.png
    bundle: players-and-pitches
    title: 'Making a pitch, once'
    caption: 'The lower half of the card that makes a pitch, from the pull request for version 1.74.0, with Camping picked: the three Unreal scenes, the name Starry Glade with SHUFFLE, Who can find it set to Open, nearby, a place kept to about 1 km, and an optional PIN of four numbers, here 2468 on a test pitch.'
    date: '2026-12-10'
    source: https://github.com/jthingelstad/kubb.thingelstad.xyz/pull/370
  - file: lobby-pitch-made.png
    bundle: players-and-pitches
    title: The lobby of a pitch that keeps its choices
    caption: 'The same test pitch’s lobby on a wide screen: Pick a side, with Team A and Team B empty, and on the right the game’s options, Raising, Wind and Throw to go, which the host still sets. About this pitch shows Starry Glade, Open, nearby and a hidden PIN as plain lines, with nothing to switch.'
    date: '2026-12-10'
    source: https://github.com/jthingelstad/kubb.thingelstad.xyz/pull/370
  - file: badges-2026-12-11.json
    bundle: players-and-pitches
    title: The badge list the game serves
    caption: 'The file at play.throwingwood.com/badges.json on December 11, 2026: 27 badges in five families, each with its words, its levels and where its pictures are. Twenty-one are the engine’s. Six were added on the server on December 10: Pitch maker, Pitch hopper, US Nationals 2027, First 100, First 25 makers and Tester.'
    date: '2026-12-11'
    source: https://play.throwingwood.com/badges.json
  - file: pick-a-pitch.png
    bundle: chips-and-emotes
    title: 'Pick a pitch, on December 11'
    caption: 'The first screen at version 3.0.10. A search field and the filters All, Playing now, Need players, Yours, Following, Played on and House stand over a list of pitches. The Backyard is first, “Park · you vs Club Bot”, with PLAY, and Clubhouse Green, Sapling Meadow and Baseline Grounds follow with JOIN.'
    date: '2026-12-11'
    source: https://github.com/jthingelstad/kubb.thingelstad.xyz/pull/419
  - file: play-tab.png
    bundle: chips-and-emotes
    title: 'Hej! Want a game?'
    caption: 'The home three days later, at version 3.1.16: the Park with a king in the middle, two tabs, Pitches and PLAY, and the game’s new logo. The Backyard is set to a Beginner Bot, with PLAY under it and “Sign in to earn chips and badges”. At the right are Play a friend, Practice and Watch bots.'
    date: '2026-12-14'
    source: https://github.com/jthingelstad/kubb.thingelstad.xyz/pull/470
  - file: throw-and-emotes.png
    bundle: chips-and-emotes
    title: 'Three taps, and eight emotes'
    caption: 'The throw to go in a match against a Beginner Bot. At the right 1 THROW is lit, with 2 POWER and 3 RELEASE after it, over a bar with the yellow stripe for the power and the marks for the release. The target is at 2.6 meters, ARC is 22° and TILT 0, and the emote picker is open on the eight every player starts with.'
    date: '2026-12-14'
    source: https://github.com/jthingelstad/kubb.thingelstad.xyz/pull/471
  - file: locker.png
    bundle: chips-and-emotes
    title: 'The Locker'
    caption: 'Fifty chips, from the First 100 badge, five chip games left today, 8 of 72 emotes, all of them favorites, and three new in the shop at 250 chips each.'
    date: '2026-12-14'
    source: https://github.com/jthingelstad/kubb.thingelstad.xyz/pull/461
  - file: shop.png
    bundle: chips-and-emotes
    title: 'The Shop'
    caption: 'The top of the Beginner shelf, where each emote is 250 chips: a king giving a side-eye, a red kubb steaming from both sides, a kubb behind a mound of sand, a king with a cheese on its crown and batons in gloves.'
    date: '2026-12-14'
    source: https://github.com/jthingelstad/kubb.thingelstad.xyz/pull/477
  - file: emotes-sheet-1.png
    bundle: chips-and-emotes
    title: 'Twelve emotes, before and after'
    caption: 'A sheet from the review of the art. Each emote has its opening pose at the left and its payoff at the right, among them Crying Baton, Side-Eye King, Laughing Kubb, Crown Tip, Heartwood, Popcorn Kubb, Steaming Kubb and Head in Sand. A black outline is Beginner, marigold Club and violet Pro.'
    date: '2026-12-14'
    source: https://github.com/jthingelstad/kubb.thingelstad.xyz/blob/358ad09727e58eaaa77330defac07f184d9daf52/art/emotes/review/sheets/1.png
  - file: emotes-sheet-3.png
    bundle: chips-and-emotes
    title: 'Twelve more, with Timber!'
    caption: 'Another sheet of the same review, with King of the Woods, Double Take, Mind the King, Kubb Sandwich, Under Review, Timber!, Splinter, Slow Clap, Blame the Wind, Cheese Grin, Ready and King Shot.'
    date: '2026-12-14'
    source: https://github.com/jthingelstad/kubb.thingelstad.xyz/blob/358ad09727e58eaaa77330defac07f184d9daf52/art/emotes/review/sheets/3.png
  - file: home-together.png
    bundle: home-and-3-2
    title: 'Grab your friends. Topple the king.'
    caption: 'The top of throwingwood.com, as rebuilt on December 15. A tag reads “NEW Chips, badges and emotes” over the headline, and under it are PLAY NOW, the App Store’s badge and a button for the Android 3.2 Preview. At the right a phone shows the game’s home, “Hej! Want a game?”, with the Backyard set to a Beginner Bot, and a card with a king in glasses leans on its corner.'
    date: '2026-12-18'
    source: https://throwingwood.com/
  - file: game-night.png
    bundle: home-and-3-2
    title: 'Game night in three taps'
    caption: 'The next part of the home page. A black strip reads FREE, NO ADS and PLAYS IN YOUR BROWSER, and names iPhone, iPad, Android (preview), Apple TV and Vision Pro. Three emotes stand over three steps: 1. Send a link, 2. Take turns throwing, 3. Talk a little trash, where a missed king earns a Tiny Violin. MAKE A PITCH is under them.'
    date: '2026-12-18'
    source: https://throwingwood.com/
  - file: android-preview-row.png
    bundle: home-and-3-2
    title: 'Android, 3.2 Preview'
    caption: 'A row of the home page under “Phones, laptops and TVs play together”. Android has a 3.2 PREVIEW tag: a Backyard game or practice offline, on a 64-bit device running Android 10 or newer, with DOWNLOAD APK (35 MB) at the right and a link to how to install it.'
    date: '2026-12-18'
    source: https://throwingwood.com/
  - file: how-to-throw-3.2.png
    bundle: home-and-3-2
    title: 'How to throw, card 1 of 4'
    caption: 'The card that opens over the practice pitch. A green panel shows the bar with its yellow mark, the ring and the word THROW beside a pale circle for a finger. Under it: “Tap THROW. The ring drops on its own.”, with CLOSE, BACK and NEXT.'
    date: '2026-12-18'
    source: https://play.throwingwood.com/
  - file: timed-throw-3.2.png
    bundle: home-and-3-2
    title: 'A throw, between THROW and POWER'
    caption: 'The practice pitch in the Park with batons and five base kubbs. THROW is ticked, 2 POWER is lit and 3 RELEASE waits. The bar at the right has its yellow mark above a white line, the target is at 8 M, ARC is 22° and TILT 0, and the wide yellow button now reads POWER.'
    date: '2026-12-18'
    source: https://play.throwingwood.com/
  - file: controller-check.png
    bundle: controllers-and-stacking
    title: 'Check the controller'
    caption: 'A card over Settings. A green panel holds the throw’s bar, with its yellow mark and a white ball at the foot, beside “1 / 8 · 0 taps”. BACK and a yellow RELEASE are under it, and the button that opened it, CHECK THE CONTROLLER, shows behind. The foot of Settings reads 3.2.67 (3.3.4).'
    date: '2026-12-22'
    source: https://play.throwingwood.com/
  - file: kubb-stacking.png
    bundle: controllers-and-stacking
    title: 'Kubb Stacking, in the Backyard’s lobby'
    caption: 'The Backyard’s lobby in the Park, with Polite Baobab on Team A against Beginner Bot. Down the right are the game’s options: SIDES, FIRST TURNS, RAISE KUBBS, WIND, THROW FOR FIRST and, last, KUBB STACKING, set to On. Under it: “When thrown kubbs touch in the opposing half, stand them together as a stack where they landed, making them easier to knock down.”'
    date: '2026-12-22'
    source: https://play.throwingwood.com/
  - file: drill-landing-spot.png
    bundle: controllers-and-stacking
    title: 'Where the kubb lands'
    caption: 'The practice pitch set to KUBBS, under the label “Practice · KUBBS · LANDING 3.7 M”. A yellow ring lies by the middle line, a dashed line runs to it from the thrower’s kubb, and a row of white dots comes down into it. The bar at the right marks 3.7 M, the wide button reads THROW, ARC is 47° and SPIN 0.'
    date: '2026-12-22'
    source: https://play.throwingwood.com/
  - file: choose-a-mode.png
    bundle: version-4-0
    title: 'Choose a mode'
    caption: 'A card over Home, headed “Choose a mode” and under it “The same wood and the same throw, with different rules.” Four pictures stand in a row. Kubb is three kubbs and a baton in colour: “Scenes, wind and stacking.” The other three are grey, each with a lock: Baseball Kubb, “Six to nine innings. Every base kubb is a run.” Power Kubb, “Every kubb you topple earns power. Spend it on a move for your next baton.” Speed Kubb, “Race the other player down your own pitch: five kubbs, then the king.” Each says to finish a game of Kubb to open it.'
    date: '2026-12-25'
    source: https://play.throwingwood.com/
  - file: ballpark.png
    bundle: version-4-0
    title: 'Baseball Kubb, at the Ballpark'
    caption: 'Home with Baseball Kubb chosen. “Hej! Want a game?” is at the top left, with Pitches and PLAY in the middle and SIGN IN at the right. A grey kubb in a ball cap laughs beside a baseball and a base, over the words “Baseball Kubb, Innings and runs”, with an arrow at each side. Behind it is a ballpark at dusk: two light towers, bunting, an outfield wall and an infield. A card at the foot reads “Ballpark” with a lock.'
    date: '2026-12-25'
    source: https://play.throwingwood.com/
  - file: speedway.png
    bundle: version-4-0
    title: 'Speed Kubb, at the Speedway'
    caption: 'Home with Speed Kubb chosen. A grey kubb in sunglasses leans through a checkered tape, over the words “Speed Kubb, Race to the king”. The place is a hall under steel arches, with two checkered banners, a set of start lights at each side and lanes in red, yellow, green and blue running away down the floor. A card at the foot reads “Speedway” with a lock.'
    date: '2026-12-25'
    source: https://play.throwingwood.com/
  - file: the-hand.png
    bundle: version-4-0
    title: 'The hand, in the lesson'
    caption: 'The practice pitch in the Park, under the label “Practice · GUIDED THROW”. THROW has been pressed. At the lower right a wooden hand holds a baton by one end on a grey ring, its tip in the white stripes marked POWER, with a yellow mark further round marked RELEASE. The line across the top says “Watch the tip move to white.” The wide button under the ring now reads POWER, and Skip is at the lower left.'
    date: '2026-12-25'
    source: https://play.throwingwood.com/practice/
  - file: whats-new-4.0.0.png
    bundle: version-4-0
    title: 'Web 4.0.0, on What’s new'
    caption: 'The entry on What’s new: Web 4.0.0, “Engine 4.1.3.” Four lines follow. Three more games beside Kubb: Baseball Kubb, Speed Kubb and Power Kubb, which is in beta, against bots or signed in with a friend in all but Speed Kubb’s Kubb 99. A new throw, where a hand swings the baton: tap to start, tap for power, tap to let go. Every game pays chips and has badges of its own. And the game speaks English, Swedish, German, Spanish, Danish, French and Dutch. Under it is Engine 4.1.3, “Every throw lands as before.”'
    date: '2026-12-25'
    source: https://throwingwood.com/changelog/#web-4.0.0
  - file: server-games.md
    bundle: pitch-server
    title: 'Games that run on the pitch server'
    caption: 'The design for engine 4.2 and later, whole, from the night of December 27, 2026. A table gives the rule: a shared pitch in any mode is run by the pitch server, and one person against bots, practice, two people passing one device and the Playdate run on the device. The server holds the one engine for a match, plays the computers, keeps the clock, lands the kubbs of Kubb 99 and decides the result. An app draws, aims and sends its own player’s actions, and works out its own throw at once so the baton leaves the hand with no wait. Measured on Cloudflare’s local runtime, a whole eight-lane Kubb 99 took 27 ms of work for each second played and 32 of 128 MB.'
    date: '2026-12-27'
    source: https://github.com/jthingelstad/throwingwood-web/blob/9dbf9a6/docs/SERVER-GAMES.md
---

Kubb: Throwing Wood on the web is the [Playdate game](/things/kubb-throwing-wood/) in a web browser. The Playdate game’s own code runs in it, unchanged: the geometry, the physics, the rules, the throwing order, the computer thrower and the [Planet Kubb Notation](/things/planet-kubb-score/). It is compiled as Lua 5.4 in WebAssembly, so the same throw gives the same result in every browser.

There are three ways to play. With friends, on a pitch at a link: whoever opens it takes a seat in the lobby, up to six a side, and a bot can take a seat no one has. Against bots in the Backyard, on the player’s own device, with no signal needed. Or on the practice pitch, throwing at the king alone.

A throw is three taps in time. THROW starts the backswing, POWER stops it at the distance, and RELEASE lets go as a ring crosses the solid mark. The target circle is dragged on the pitch. In a shared match the thrower’s browser decides the throw and sends it, and every other browser replays it on its own copy of the pitch, and while someone aims, everyone else watches. On the first day the crank was a dial, wound back with a drag, and the only shouts were NICE!, OOH! and TOK!

It wears the Playdate game’s Woodcut in colour: black outlines and hard shadows, a green pitch, Team A in marigold and Team B in violet, TOK! and KLAK! bursts, and the recorded knocks of wood. A player can sign in, for a profile, badges and chips, and a guest plays without.

Jamie asked for the Playdate game on the web, the same game with something of the web added, and Claude built it in one day, November 15, 2026, while the Playdate game was at its release candidate. Jamie made the design calls that day: teams picked in a lobby, a match, the computer and an open pitch, Woodcut in colour, and live and listed. Scored drills, saved players and the games list stayed on the Playdate.

On November 16 a tester sent a report from inside it: six batons at one field kubb, and every one missed. A match here is kept as the actions its players sent, so this one could be replayed exactly, and the replay is kept until November 17, 2027. It is the match in [the gadget](#gadget).

On November 17 it moved to its own domain, [throwingwood.com](https://throwingwood.com/), and the old address sends visitors there. The same day the game’s core came out of the Playdate game as [the Kubb Engine](/things/kubb-engine/), with the session and the room that had been written for the web, and the web began carrying the engine from its tagged releases. Since that day [the iPhone game](/things/kubb-throwing-wood-iphone/) plays the same engine, so a phone and a browser can play opposite sides of one match. On November 18 it got a [privacy page](https://throwingwood.com/privacy/), shared with the iPhone game.

On November 19 its controls were remade for a hand, and the iPhone game took the same ones. The clock or [a linear meter](#artifact-hint-linear-phone.png), at the left or the right, was the player’s choice in [the menu](#artifact-menu.png). Jamie, that day: “I’m considering a player preference for a circular meter (clock) versus a linear meter ... The logic is the same to me. Just a choice if you want to spin your thumb or crank -- or use a different hand to flick” ([the site’s notes](https://github.com/jthingelstad/kubb.thingelstad.xyz/blob/main/docs/CLIENT.md)). A player who had not managed a throw was [shown one on the meter](#artifact-hint-clock-phone.png), with a coach line for the first few. [A phone on its side](#artifact-phone-on-its-side.png) gets the wide layout, with the plan’s controls at the far edge.

In the night of November 19 to 20, highlight reels went live: a short video of a match’s best throws, made on the server from the kept replay.

Version 0.4.0, on the afternoon of November 20, made throwingwood.com the home of the whole game, not only of the web version. [The front page](#artifact-landing.png) says what kubb is and offers three ways to play. The game’s own page moved to [/web/](#artifact-web-page.png), beside pages for the iPhone app, the Playdate game, the Kubb Engine and kubb clubs and sites to find.

Version 0.5.0 followed on engine 0.9.0, with 0.8.2 and 0.7.4 beside it, so a match begun on an older engine plays on that one. The computer’s level became an option of the match, and ARC, TILT and SPIN [sliders that stop anywhere](#artifact-practice-0.5.0.png).

In version 0.6.0, an hour later, [the page for the Playdate game](#artifact-playdate-page.png) stands on its own, with the game’s reel, the download and the three steps to sideload it. The privacy page and /web/ say it plainly: “Matches are recorded to help make the game better.”

Version 0.7.0, an hour after that, brought scenes. A match can be played in the Day, as every match was before; at [Night](#artifact-night-practice.png), on a real pitch under a full moon, with stardust behind a thrown baton; or in [Neon](#artifact-neon-practice.png), a black world on a grid of light. It was a row on [the Play the computer card](#artifact-scene-row.png), and in a lobby the host picks for everyone. A scene was a look only then, with the same engine and the same throws, and the clock, the sliders and the cards go dark with the pitch. Every scene’s type is held to a contrast of 7:1 or better ([the site’s notes on scenes](https://github.com/jthingelstad/kubb.thingelstad.xyz/blob/main/docs/SCENES.md)).

Version 0.8.0 followed half an hour later, with observer mode and a free camera. Jamie asked for it: “I want to allow an observer to view open games that people are playing” ([the site’s notes on watching](https://github.com/jthingelstad/kubb.thingelstad.xyz/blob/main/docs/OBSERVER.md)). Beside JOIN on [the open games list](#artifact-open-games.png) there was now WATCH. An observer is in step at once, even in the middle of a match, and can never throw or become the host. Anyone who watches in the wide view can turn round the pitch, tilt the view, move over it and zoom, with a mouse, fingers or the keys. [A moved view](#artifact-watch-moved.png) has RESET VIEW to go back to [where it began](#artifact-watch-wide.png), and it works in every scene, [Neon](#artifact-watch-neon-moved.png) too.

Version 0.9.0, on November 21, moved live play from the WebSocket rooms to a pitch server on Cloudflare, a Worker with a Durable Object for each pitch and one for the lobby, beside an HTTPS API ([the pull request](https://github.com/jthingelstad/kubb.thingelstad.xyz/pull/100)). The server runs no engine and passes on only actions, and a dropped connection comes back in about a second. The old rooms server was retired the same evening, and the privacy page names Cloudflare ([the pull request](https://github.com/jthingelstad/kubb.thingelstad.xyz/pull/102)).

Ten versions followed on November 22, and the last took the number 1.0.0, on engine 1.0.0 ([the pull request](https://github.com/jthingelstad/kubb.thingelstad.xyz/pull/124)). It has new play screens and a new look for its buttons, cards and menus, seven scenes, Kid matches against the computer, neighboring pitches in the Tournament that play matches of their own, the drive, and computer players added to a team on a shared pitch. On November 24 the front page gained the App Store’s badge, the day [the iPhone game](/things/kubb-throwing-wood-iphone/) went live there.

Version 1.5.0, on November 26, moved to engine 1.4.0, with a meter of Easy, Standard or Hard for each thrower and the throw to go. Version 1.6.0, the next day, added [What’s new](#artifact-whats-new.png), one page that lists every version of the web game, the iPhone and iPad app, the Playdate game and the Kubb Engine, newest first. Version 1.8.0, on November 28, moved to engine 1.5.0, on which a match with friends is checked move by move ([the pull request](https://github.com/jthingelstad/kubb.thingelstad.xyz/pull/158)).

Version 1.12.0, on November 29, on engine 1.8.1, brought the scenes to [nine](#artifact-menu-nine-scenes.png) ([the pull request](https://github.com/jthingelstad/kubb.thingelstad.xyz/pull/169)). [Court](#artifact-court-practice.png), [Snow](#artifact-snow-practice.png) and [Mars](#artifact-mars-practice.png) joined the scene picker. The pitch shows the ground the pieces meet, from roots at the campsite to footprints on the beach, and on Mars a rover on the sideline follows the throw. [The front page](#artifact-three-ways-to-start.png) offers three ways to start: against the computer, from Kid to Pro; with friends, on a pitch that is invite only or open; or the practice pitch, where nothing counts.

Version 1.19.0, on December 1, added a third way to throw, Direct, beside Clock and Linear ([the pull request](https://github.com/jthingelstad/kubb.thingelstad.xyz/pull/201)). A player touches a target, draws back to see the likely flight, then swipes forward and lifts, with a mouse or a finger. Version 1.20.0, the same day, dropped the engines of the 1.5 and 1.7 games, and since then the site carries one engine, the newest ([the pull request](https://github.com/jthingelstad/kubb.thingelstad.xyz/pull/204)).

Six versions followed on December 2, one for each engine from 1.10.0 to 1.13.0 and two more, and [What’s new](#artifact-whats-new-december-2.png) lists them under that day. Version 1.24.0 offers the iPhone app in a bar at the top of Safari on an iPhone or iPad, and a pitch’s own page opens the app on that pitch. In 1.25.0 the game says “The king is in the way” over the meter while the line to a kubb passes the king ([the pull request](https://github.com/jthingelstad/kubb.thingelstad.xyz/pull/231)).

On December 4 the three ways to throw became one. Since version 1.26.0 every throw is [a pull, a let-go and a tap](#artifact-throw-page.png): pull back for distance, let go to start the swing, and tap as the knob crosses the solid mark ([the pull request](https://github.com/jthingelstad/kubb.thingelstad.xyz/pull/240)). Clock, Linear and Direct are gone. Two fingers move where the thrower stands, and One key in Settings makes each move a single press. The practice pitch teaches the throw on [four cards](#artifact-how-to-throw-card.png).

The same day the game got an address of its own. From version 1.27.0 it is at [play.throwingwood.com](https://play.throwingwood.com/), and the pages about it stay at throwingwood.com ([the pull request](https://github.com/jthingelstad/kubb.thingelstad.xyz/pull/246)). Since 1.30.0 it opens on [a home screen of its own](#artifact-play-home.png), with the computer playing behind the menu ([the pull request](https://github.com/jthingelstad/kubb.thingelstad.xyz/pull/261)), and since 1.32.0 the page of the nine scenes has [a clip of play in each](#artifact-scenes-court-clip.png) ([the pull request](https://github.com/jthingelstad/kubb.thingelstad.xyz/pull/264)).

A pitch also began to keep every game played on it. Any player can press PLAY AGAIN, and a match can be the best of 3, 5 or 7. Each game has its own replay and its own link ([the pull request](https://github.com/jthingelstad/kubb.thingelstad.xyz/pull/269)). The scenes filled in the same day: the Park, Techno and Camping in version 1.36.0 ([the pull request](https://github.com/jthingelstad/kubb.thingelstad.xyz/pull/244)) and the other six in 1.40.0, where [the Court](#artifact-court-neighbours.png) has a court on either side of it ([the pull request](https://github.com/jthingelstad/kubb.thingelstad.xyz/pull/272)).

On December 8 a pitch’s link began to last. A pitch nobody is on is kept 30 days after its last change, where it had been 48 hours ([the pull request](https://github.com/jthingelstad/kubb.thingelstad.xyz/pull/293)). The same day a finished match’s link began to show who won only once the server had played the kept replay again and reached the same end ([the pull request](https://github.com/jthingelstad/kubb.thingelstad.xyz/pull/298)).

That evening accounts came to the web, in version 1.45.0 ([the pull request](https://github.com/jthingelstad/kubb.thingelstad.xyz/pull/310)). An account is optional: a player signs in with an email address for a profile, and a guest plays as before. Version 1.47.0, hours later, turned on the rest ([the pull request](https://github.com/jthingelstad/kubb.thingelstad.xyz/pull/315)): three house pitches, Beginner, Club and Pro, always open with bots in the empty seats, and badges for a signed-in player. A profile’s picture is [one of 28 pictures](#artifact-profile-picture-picker.png). [All of them](#artifact-art-contact-sheet.png) are drawn by a tool from the engine’s own pieces ([the pull request](https://github.com/jthingelstad/kubb.thingelstad.xyz/pull/341)).

December 10 was about pitches. Since version 1.74.0 [a pitch is made once](#artifact-make-a-pitch.png), with its scene, who can find it and an optional PIN of four numbers, and [its lobby](#artifact-lobby-pitch-made.png) shows those as settled while the host still sets each game’s options ([the pull request](https://github.com/jthingelstad/kubb.thingelstad.xyz/pull/370)). Without an account a player starts a Quick Pitch for the people sent its link. Version 1.75.0 runs engine 3.0 beside 2.1 and 1.13, so the apps in the App Store still join ([the pull request](https://github.com/jthingelstad/kubb.thingelstad.xyz/pull/374)), and 1.77.0 lists Your pitches on the home ([the pull request](https://github.com/jthingelstad/kubb.thingelstad.xyz/pull/377)). Since 1.79.0 every player, pitch and game has a tag, such as #K7QM3RXT ([the pull request](https://github.com/jthingelstad/kubb.thingelstad.xyz/pull/384)). [The badge list](#artifact-badges-2026-12-11.json) is served from the site since 1.78.0, with six badges the engine does not hold ([the pull request](https://github.com/jthingelstad/kubb.thingelstad.xyz/pull/381)).

On December 11 the game’s first screen became a list. [Pick a pitch](#artifact-pick-a-pitch.png), in version 1.91.0, finds a pitch by its name or tag and says JOIN or WATCH. Above the rest is the Backyard, a game against bots on the player’s own device, up to six a side, each bot at its own level ([the pull request](https://github.com/jthingelstad/kubb.thingelstad.xyz/pull/419)). Then the web took the apps’ version numbers, and the next release was 3.0.4, with one card for the end of a game and a list of Your games, each with its replay ([the pull request](https://github.com/jthingelstad/kubb.thingelstad.xyz/pull/422)). The next morning Jamie wrote in the Weekly Thing about the multiplayer layer he had been adding that week: [“I’ve thought many times that the complexity of this solution would require a team of dozens of engineers in the past, and it would have taken months and months of work.”](https://weekly.thingelstad.com/archive/357/)

On December 14 the highlight reels were taken out. Replays stayed, and a match against a bot still gets a link when it is shared ([the pull request](https://github.com/jthingelstad/kubb.thingelstad.xyz/pull/455)). The same morning chips and emotes were turned on for every player ([the pull request](https://github.com/jthingelstad/kubb.thingelstad.xyz/pull/459)). A match pays 10 [chips](#artifact-locker.png) and a win pays more, for the first five matches of a player’s day, and a badge pays once for each level ([the pull request](https://github.com/jthingelstad/kubb.thingelstad.xyz/pull/449)). Chips buy emotes in [the Shop](#artifact-shop.png), [kubbs, kings and batons](#artifact-emotes-sheet-1.png) that act out a feeling with a sound of their own, such as [Timber! and Blame the Wind](#artifact-emotes-sheet-3.png). There are 72, and eight come free.

That evening the game changed its look and its throw. Version 3.1.0 runs engine 3.1, on which a baton thrown close to the line goes low and hard ([the pull request](https://github.com/jthingelstad/kubb.thingelstad.xyz/pull/466)). Since 3.1.1 [it opens on PLAY](#artifact-play-tab.png) ([the pull request](https://github.com/jthingelstad/kubb.thingelstad.xyz/pull/470)). Version 3.1.2 took out the pull, so [the throw](#artifact-throw-and-emotes.png) is three taps, THROW, POWER and RELEASE ([the pull request](https://github.com/jthingelstad/kubb.thingelstad.xyz/pull/471)), and 3.1.4 brought a new lobby with one PLAY button that says what it is waiting for ([the pull request](https://github.com/jthingelstad/kubb.thingelstad.xyz/pull/474)).

On December 15 throwingwood.com got [a new home page](#artifact-home-together.png), about getting friends into a game: [send a link, take turns throwing, talk a little trash](#artifact-game-night.png) ([the pull request](https://github.com/jthingelstad/kubb.thingelstad.xyz/pull/498)). In version 3.1.29, the same day, toppling the king shakes the pitch and the game says KING! ([the pull request](https://github.com/jthingelstad/kubb.thingelstad.xyz/pull/500)).

Version 3.2.0, on December 17, plays engine 3.2 alone ([the pull request](https://github.com/jthingelstad/kubb.thingelstad.xyz/pull/506)). Engines 3.0, 2.1 and 1.13 left together, and the iPhone and Apple TV apps need their own 3.2.0 to join a pitch. [The throw](#artifact-timed-throw-3.2.png) says EARLY, ON TIME or LATE at the release, ARC sets how high the baton leaves, and [How to throw](#artifact-how-to-throw-3.2.png) walks through it in four cards. That night the home page began to offer [a preview for Android](#artifact-android-preview-row.png), an APK to download ([the pull request](https://github.com/jthingelstad/kubb.thingelstad.xyz/pull/515)).

Versions kept coming after that, to 3.2.40 on December 21 ([What’s new](https://throwingwood.com/changelog/)). Since 3.2.20, on December 19, the game plays with a controller or a keyboard, and Settings has [a check of the controller’s timing](#artifact-controller-check.png). Version 3.2.32, on December 20, carries engine 3.3 beside 3.2 and offers [Kubb Stacking](#artifact-kubb-stacking.png) in a lobby, and since 3.2.33 a drill’s yellow spot is [where the kubb first lands](#artifact-drill-landing-spot.png). On December 21 the Holler was taken out, and emotes are how players react on a shared pitch.

Small versions followed, 43 of them from 3.2.41 to 3.2.83 ([What’s new](https://throwingwood.com/changelog/)). On December 22 every badge got a new picture. Version 3.3.0, on the morning of December 24, marked the day [the iPhone app’s 3.3](/things/kubb-throwing-wood-iphone/) reached the App Store ([the pull request](https://github.com/jthingelstad/throwingwood-web/pull/935)).

Version 4.0.0 went live late that night, on engine 4.1.3 ([the pull request](https://github.com/jthingelstad/throwingwood-web/pull/943)). Home now asks which game: [Kubb, Baseball Kubb, Power Kubb or Speed Kubb](#artifact-choose-a-mode.png), the engine’s three [game modes](/things/kubb-engine/#artifacts-version-4-1). Each has a place of its own, [the Ballpark](#artifact-ballpark.png), the Forge and [the Speedway](#artifact-speedway.png), and opens once a player has finished a game of Kubb. They are played against bots, or signed in with a friend, and Power Kubb is marked a beta. [A hand](#artifact-the-hand.png) now swings the baton through the three taps. Every game pays chips and has badges of its own, and the game speaks seven languages ([What’s new](#artifact-whats-new-4.0.0.png)).

On December 25 guests began to play every mode with friends, and Kubb 99 took one to eight people on a pitch ([the pull request](https://github.com/jthingelstad/throwingwood-web/pull/973)). On December 27 version 4.0.26 began to run [the engine’s physics in C](/things/kubb-engine/#artifacts-version-4-3), and since 4.0.28 the pitch server plays a shared match itself ([the design](#artifact-server-games.md), [the pull request](https://github.com/jthingelstad/throwingwood-web/pull/1012)). A signed-in player got a Backyard, a pitch with their name on it, and since 4.0.30 [a pitch plays every mode](/things/kubb-engine/#artifact-whats-new-december-27.png), with up to twelve in Kubb 99 and King Race.
