---
title: 'Kubb: Throwing Wood on the web'
site_name: 'Kubb: Throwing Wood'
summary: 'The Playdate game Kubb: Throwing Wood in a web browser: a match on a link with friends, a match against the computer, or the practice pitch, thrown with one timed move, a pull, a let-go and a tap, in place of the crank. Anyone can watch an open game and move the camera round the pitch. It runs the Kubb Engine, and a phone running the iPhone game can join its pitches. It reached version 1.0.0 on November 22, 2026, and has nine scenes to play in. Since December 4 the game itself is at play.throwingwood.com. Since December 8 a player can sign in for a profile and badges, and since December 10 a signed-in player makes pitches that last, each with a tag of its own.'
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
    repository: jthingelstad/kubb.thingelstad.xyz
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
connections:
  - to: kubb-engine
    label: runs
    detail: The engine’s core, session and room, copied in from a tagged release byte for byte and checked file by file. The web’s WebAssembly Lua is the reference every other copy of the engine is measured against.
    source: https://github.com/jthingelstad/kubb.thingelstad.xyz
  - to: kubb-throwing-wood
    label: is the Playdate game, in a browser
    detail: The Playdate game’s own Lua core, its geometry, physics, rules, throwing order, computer thrower and notation, runs unchanged in the browser, since November 17, 2026 as the Kubb Engine. A pull and a timed tap stand in for the crank, and the look is the game’s Woodcut in colour.
    source: https://throwingwood.com/
face: tok.png
gadget:
  title: Watch a match
  summary: A kept match from the game on the web, replayed throw by throw from its recorded actions, in a frame from throwingwood.com.
story:
  color: '#3f7a2e'
  introduction: Friends on one pitch, each on their own screen.
  engineering:
    - The Kubb Engine, the Playdate game’s Lua core with a session and a room around it, runs unchanged in the browser, compiled as Lua 5.4 in WebAssembly with wasmoon, so the same throw gives the same result in every browser. It is copied in from a tagged release. For a time the site carried several releases at once, so each match was played, replayed and drawn on the engine it began on. From December 1, 2026, it carried the newest alone, and a match made on an older engine was no longer replayed. Since December 8 it carries more than one again, on December 10 engine 3.0 beside 2.1 and 1.13, and a pitch plays on the newest engine every member carries.
    - Since version 1.26.0, on December 4, 2026, there is one throw. A press and a pull down sets the distance on a bar beside the finger, letting go starts a knob up the bar at the same pace for every throw, and a tap as it crosses the solid mark releases. An early or a late tap still throws, and the baton goes where the timing sent it. Before that the crank was a dial, a straight linear meter or, from version 1.19.0, a swipe called Direct, the player’s choice.
    - In a shared match the browser of whoever throws decides the throw and sends the launch. Every other browser replays it on its own copy of the pitch and checks a hash of the match. While someone aims, the others watch their aim and their dial move.
    - Since November 21, 2026, live play runs on a pitch server on Cloudflare, a Worker with one Durable Object for each pitch and one for the lobby of open games. It runs no engine and passes on only actions. What it keeps it pushes, signed, to an HTTPS API on AWS, which serves replays, reels and reports. Accounts came on December 8, 2026, and are optional. A player signs in with an email address, and a guest still plays.
    - On engine 1.5.0 and later, each browser checks an action from another player before it applies it, and a match offered by the pitch is rebuilt from its start and its log, never adopted.
    - Since December 8, 2026, a finished pitch match’s result shows on its link only after the server has played the kept replay again on the match’s own engine and reached the same final state.
    - The profile pictures and the badge pictures are not drawn by hand. A tool poses the engine’s own pieces on each scene’s ground, films them with the engine’s camera and draws them with the game’s renderer.
    - The badge list is served. Since version 1.78.0, /badges.json is the newest engine’s list with the server’s own badges laid over it, so a new badge needs no release of the apps.
    - A highlight reel is made on the server by a Lambda function that plays a finished match’s kept replay through the engine, draws its best throws frame by frame and encodes them with ffmpeg, as a tall video and a wide one.
    - A scene began as a look only, a name the engine kept and never read. Since engine 1.10.0 a scene, its ground and its set are one unit. Everything that draws a match, the game, its replay, the embed and the reel on the server, draws it through one stage that takes that name, and a name the browser does not know is drawn as the day.
    - The free camera is an orbit round a point on the pitch, made with the same lookAt arithmetic as the engine’s own camera, so every scene draws through it as through any other. It keeps the wide view’s lens, so closer means the eye moving, and it is off in the thrower’s view, which follows each throw.
    - The site is static, on S3 behind CloudFront, drawn with JavaScript on a canvas. Since December 4, 2026, the game is at play.throwingwood.com, where it installs as an app and plays the computer and practice with no connection, and the pages about it stay at throwingwood.com.
  stack:
    - Lua 5.4
    - WebAssembly
    - JavaScript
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
    caption: 'The contact sheet from the game’s art notes. First the 28 profile pictures, a king, a kubb and a baton in each of the nine scenes with Techno’s second kubb, then a bot’s picture for each level. Under them is a picture for each badge, at Beginner, Club and Pro where it has levels, with each badge’s short name beside it. A tool draws every one from the engine’s own pieces and scenes. The file was re-encoded for this page with a smaller palette.'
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
---

Kubb: Throwing Wood on the web is the [Playdate game](/things/kubb-throwing-wood/) in a web browser. The Playdate game’s own code runs in it, unchanged: the geometry, the physics, the rules, the throwing order, the computer thrower and the [Planet Kubb Notation](/things/planet-kubb-score/). It is compiled as Lua 5.4 in WebAssembly, so the same throw gives the same result in every browser.

There are three ways to play. The home page starts a pitch at a random link. Friends who open the link arrive in a lobby, type a name and pick Team A or Team B, up to six a side, and the host starts the match. A side with no one on it is played by the computer. There is also a match against the computer alone, and an open practice pitch for throwing batons and drilling kubbs.

The Playdate’s crank is a dial here. A press on the dial and a drag round it, with a mouse or a finger, winds back; a swing forward and a let-go throws. The pointer’s motion feeds the same swing code the crank does, and the target circle is dragged on the pitch. In a shared match the thrower’s browser decides the throw and sends it, and every other browser replays it on its own copy of the pitch. While someone aims, everyone else watches the aim and the dial move, and a few shouts can be sent: NICE!, OOH! and TOK!

It wears the Playdate game’s Woodcut in colour: black outlines and hard shadows, a green pitch, Team A in marigold and Team B in violet, TOK! and KLAK! bursts, and the recorded knocks of wood. There are no accounts, and a room expires after 48 hours.

Jamie asked for the Playdate game on the web, the same game with something of the web added, and Claude built it in one day, November 15, 2026, while the Playdate game was at its release candidate. Jamie made the design calls that day: teams picked in a lobby, a match, the computer and an open pitch, Woodcut in colour, and live and listed. Scored drills, saved players and the games list stayed on the Playdate.

On November 16 a tester sent a report from inside it: six batons at one field kubb, and every one missed. A match here is kept as the actions its players sent, so this one could be replayed exactly, and the replay is kept until November 17, 2027. It is the match in [the gadget](#gadget).

On November 17 it moved to its own domain, [throwingwood.com](https://throwingwood.com/), and the old address sends visitors there. The same day the game’s core came out of the Playdate game as [the Kubb Engine](/things/kubb-engine/), with the session and the room that had been written for the web, and the web began carrying the engine from its tagged releases. Since that day [the iPhone game](/things/kubb-throwing-wood-iphone/) plays the same engine, so a phone and a browser can play opposite sides of one match. On November 18 it got a [privacy page](https://throwingwood.com/privacy/), shared with the iPhone game.

On November 19 its controls were remade for a hand, and the iPhone game took the same ones. The clock or [a linear meter](#artifact-hint-linear-phone.png), at the left or the right, is the player’s choice in [the menu](#artifact-menu.png). Jamie, that day: “I’m considering a player preference for a circular meter (clock) versus a linear meter ... The logic is the same to me. Just a choice if you want to spin your thumb or crank -- or use a different hand to flick” ([the site’s notes](https://github.com/jthingelstad/kubb.thingelstad.xyz/blob/main/docs/CLIENT.md)). A finger on a touchscreen turns the clock from beside it and draws the linear meter from low on the screen, so neither is covered. A player who has not managed a throw is [shown one on the meter](#artifact-hint-clock-phone.png), with a mark where to pull back to, and a coach line over the meter for the first few throws. The step buttons for the arc and the tilt became sliders, SIDE VIEW shows the planned arc from out over the thrower’s shoulder, and STAND, a drag on a picture of the line, replaced WALK. A kubb is raised by touching it, AUTO ALL raises the rest of a turn’s, and the menu can raise them for the rest of the game. SEND FEEDBACK takes a throw that looked wrong or anything else. And [a phone on its side](#artifact-phone-on-its-side.png) gets the wide layout, with the plan’s controls at the far edge and one shout at a time.

In the night of November 19 to 20, highlight reels went live. When a match on a shared pitch is over, a player can ask for one: a short video of its best throws, made on the server from the kept replay with the engine’s own physics, tall for a phone and wide for a screen. A match against the computer can be shared too, and then it gets a link of its own, its replay and a reel. Anyone with the link can watch them for a year. On November 20 batons came to be drawn plain, with no bands, in every set, and that afternoon the reel’s last card gained a QR code of the match’s link, in version 0.3.0.

Version 0.4.0, the same afternoon, made throwingwood.com the home of the whole game, not only of the web version. [The front page](#artifact-landing.png) says what kubb is and offers three ways to play. The game’s own page, the old home page, moved to [/web/](#artifact-web-page.png), and there are pages for the iPhone app, the Playdate game, the Kubb Engine and kubb clubs and sites to find. The words are short and plain on purpose. Pitch, replay and share links did not change.

Version 0.5.0 came early in the afternoon, on engine 0.9.0. It carries 0.8.2 and 0.7.4 beside it, so a match begun on an older engine plays and replays on that one, and a pitch shared with a phone that has only 0.8 plays on 0.8. On a 0.9 match the computer’s level is an option of the match, on the card that starts a match against the computer and in a pitch’s lobby, where the host sets it. A player’s own level is one setting, in MENU. ARC, TILT and SPIN are [sliders that stop anywhere](#artifact-practice-0.5.0.png). And the foot of every page shows the version as 0.5.0 (0.9.0), the site’s own and then the engine’s.

Version 0.6.0 followed an hour later. [The page for the Playdate game](#artifact-playdate-page.png) stands on its own now: the game’s reel plays near the top, and the download and the three steps to sideload it are on the page, from the Playdate games site’s own files. The landing pages gained a newsletter sign-up, News from the pitch, a plain form that posts the address to Buttondown and keeps nothing on the site. A robots.txt keeps crawlers off each match’s own addresses and lets the fetchers that draw link previews in, so a shared link still shows its card. The privacy page and /web/ say it plainly: “Matches are recorded to help make the game better.” And the engine’s page counts its golden hashes from the engine it carries, 523 for 0.9.0, where it had said 505.

Version 0.7.0, an hour after that, brought scenes. A match can be played in the Day, as every match was before; at [Night](#artifact-night-practice.png), on a real pitch under a full moon, with stardust behind a thrown baton; or in [Neon](#artifact-neon-practice.png), a black world on a grid of light. A scene is a look only, with the same engine and the same throws, and it skins the controls too, so the clock, the sliders and the cards go dark with the pitch. It is a row on [the Play the computer card](#artifact-scene-row.png), with a small picture of each scene, a row in practice’s MENU, and, on a shared pitch on engine 0.9, a row in the lobby, where the host picks for everyone. A replay, an embed and a highlight reel draw a match in its own scene. With reduced motion a scene keeps its look and drops what moves on its own. Every scene’s type is held to a contrast of 7:1 or better, and the night costs about 28 milliseconds a frame where the day costs about 20, measured with the processor slowed four times ([the site’s notes on scenes](https://github.com/jthingelstad/kubb.thingelstad.xyz/blob/main/docs/SCENES.md)).

Version 0.7.1 came that night and sorted the settings by whom they belong to. The device’s own settings are one set of rows, Your name, Your level, Meter, Meter side and Sound, in the game’s MENU and on a new page, /settings/, linked from /web/. A name is typed once and kept on the device, and a match against the computer and a shared pitch both use it. The card that starts a match against the computer and the lobby show one You row, such as “Birch · Throwing at Club.”, with one CHANGE IN MENU button. Raising, by hand or automatic, is now the match’s choice and no longer a row in MENU.

Version 0.8.0 followed half an hour later, with observer mode and a free camera. Jamie asked for it: “I want to allow an observer to view open games that people are playing” ([the site’s notes on watching](https://github.com/jthingelstad/kubb.thingelstad.xyz/blob/main/docs/OBSERVER.md)). Beside JOIN on [the open games list](#artifact-open-games.png) there is now WATCH. An observer is in step at once, even in the middle of a match, and the lobby’s Watching line names it. It can never throw or act, never becomes the host and cannot shout. Anyone who watches in the wide view can move the camera: an observer, a player who watches instead, someone watching the computer, or a replay. A mouse, a finger or the keys turn round the pitch, tilt the view, move over it and zoom; on a touchscreen one finger turns, and two fingers pinch, twist and slide. [A moved view](#artifact-watch-moved.png) has RESET VIEW to go back to [where it began](#artifact-watch-wide.png). The eye stays 2.5 to 24 meters from the point it looks at and never under 0.35 meters, looks down 86 degrees at most, and keeps the horizon level. Nothing about the view is stored. It works in every scene, [Neon](#artifact-watch-neon-moved.png) too, and it needed no change to the engine or the room server. The foot of every page reads 0.8.0 (0.9.0).

Version 0.9.0, on November 21, moved live play from the WebSocket rooms to a pitch server on Cloudflare, a Worker with a Durable Object for each pitch and one for the lobby, beside an HTTPS API ([the pull request](https://github.com/jthingelstad/kubb.thingelstad.xyz/pull/100)). The server runs no engine and passes on only actions, and a dropped connection comes back in about a second. The old rooms server was retired the same evening, and the privacy page names Cloudflare ([the pull request](https://github.com/jthingelstad/kubb.thingelstad.xyz/pull/102)).

Ten versions followed on November 22, and the last took the number 1.0.0, on engine 1.0.0 ([the pull request](https://github.com/jthingelstad/kubb.thingelstad.xyz/pull/124)). It has new play screens and a new look for its buttons, cards and menus, seven scenes, Kid matches against the computer, neighboring pitches in the Tournament that play matches of their own, the drive, and computer players added to a team on a shared pitch. On November 24 the front page gained the App Store’s badge, the day [the iPhone game](/things/kubb-throwing-wood-iphone/) went live there.

Version 1.5.0, on November 26, moved to engine 1.4.0, with a meter of Easy, Standard or Hard for each thrower and the throw to go. Version 1.6.0, the next day, added [What’s new](#artifact-whats-new.png), one page that lists every version of the web game, the iPhone and iPad app, the Playdate game and the Kubb Engine, newest first. Version 1.8.0, on November 28, moved to engine 1.5.0, on which a match with friends is checked move by move ([the pull request](https://github.com/jthingelstad/kubb.thingelstad.xyz/pull/158)).

Version 1.12.0, on November 29, on engine 1.8.1, brought the scenes to [nine](#artifact-menu-nine-scenes.png) ([the pull request](https://github.com/jthingelstad/kubb.thingelstad.xyz/pull/169)). [Court](#artifact-court-practice.png), [Snow](#artifact-snow-practice.png) and [Mars](#artifact-mars-practice.png) joined the scene picker. The pitch shows the ground the pieces meet, from roots at the campsite to footprints on the beach, and on Mars a rover on the sideline follows the throw. Version 1.13.0, the same day, kicks up red dust where a piece lands there. Version 1.18.0, on November 30, moved to engine 1.9.0, whose sand on the Beach keeps its craters. [The front page](#artifact-three-ways-to-start.png) offers three ways to start: against the computer, from Kid to Pro; with friends, on a pitch that is invite only or open; or the practice pitch, where nothing counts.

Version 1.19.0, on December 1, added a third way to throw, Direct, beside Clock and Linear ([the pull request](https://github.com/jthingelstad/kubb.thingelstad.xyz/pull/201)). A player touches a target, draws back to see the likely flight, then swipes forward and lifts, with a mouse or a finger. Version 1.20.0, the same day, dropped the engines of the 1.5 and 1.7 games, and since then the site carries one engine, the newest ([the pull request](https://github.com/jthingelstad/kubb.thingelstad.xyz/pull/204)).

Six versions followed on December 2, one for each engine from 1.10.0 to 1.13.0 and two more, and [What’s new](#artifact-whats-new-december-2.png) lists them under that day. In version 1.21.0 the pitch no longer wears as a match is played, the Court is a foam mat, drawn matte, and Techno has electronic sounds of its own. In 1.22.0 every pitch is flat. Version 1.24.0 offers the iPhone app in a bar at the top of Safari on an iPhone or iPad, and a pitch’s own page opens the app on that pitch. In 1.25.0 the game says “The king is in the way” over the meter while the line to a kubb passes the king ([the pull request](https://github.com/jthingelstad/kubb.thingelstad.xyz/pull/231)). With each new engine, matches made on the one before could no longer be replayed. On December 3, when the iPhone app that plays online with it reached the App Store, the site stopped sending players to TestFlight.

On December 4 the three ways to throw became one. Since version 1.26.0 every throw is [a pull, a let-go and a tap](#artifact-throw-page.png): pull back for distance, let go to start the swing, and tap as the knob crosses the solid mark ([the pull request](https://github.com/jthingelstad/kubb.thingelstad.xyz/pull/240)). Clock, Linear and Direct are gone. Two fingers move where the thrower stands, and One key in Settings makes each move a single press. The practice pitch teaches the throw on [four cards](#artifact-how-to-throw-card.png).

The same day the game got an address of its own. From version 1.27.0 it is at [play.throwingwood.com](https://play.throwingwood.com/), the pages about it stay at throwingwood.com, and a pitch’s link is still at throwingwood.com ([the pull request](https://github.com/jthingelstad/kubb.thingelstad.xyz/pull/246)). Version 1.29.0 installs as an app and plays the computer and practice with no connection ([the pull request](https://github.com/jthingelstad/kubb.thingelstad.xyz/pull/248)). Since 1.30.0 it opens on [a home screen of its own](#artifact-play-home.png), with the computer playing behind the menu ([the pull request](https://github.com/jthingelstad/kubb.thingelstad.xyz/pull/261)), and since 1.32.0 the page of the nine scenes has [a clip of play in each](#artifact-scenes-court-clip.png) ([the pull request](https://github.com/jthingelstad/kubb.thingelstad.xyz/pull/264)).

A pitch also began to keep every game played on it. Any player can press PLAY AGAIN, and a match can be the best of 3, 5 or 7. Each game has its own replay and its own link, and the browser keeps a list called Your online games ([the pull request](https://github.com/jthingelstad/kubb.thingelstad.xyz/pull/269)). A replay can be watched for 28 days, and the result is kept for a year ([the pull request](https://github.com/jthingelstad/kubb.thingelstad.xyz/pull/270)). The scenes filled in the same day: the Park, Techno and Camping in version 1.36.0 ([the pull request](https://github.com/jthingelstad/kubb.thingelstad.xyz/pull/244)) and the other six in 1.40.0, where [the Court](#artifact-court-neighbours.png) has a court on either side of it ([the pull request](https://github.com/jthingelstad/kubb.thingelstad.xyz/pull/272)).

On December 8 a pitch’s link began to last. A pitch nobody is on is kept 30 days after its last change, where it had been 48 hours. A player who arrives after an hour with nobody on gets a fresh lobby, and a match whose players have all been gone 10 minutes is ended ([the pull request](https://github.com/jthingelstad/kubb.thingelstad.xyz/pull/293)). The same day a finished match’s link began to show who won only once the server had played the kept replay again and reached the same end ([the pull request](https://github.com/jthingelstad/kubb.thingelstad.xyz/pull/298)).

That evening accounts came to the web, in version 1.45.0 ([the pull request](https://github.com/jthingelstad/kubb.thingelstad.xyz/pull/310)). An account is optional: a player signs in with an email address for a profile, and a guest plays as before. Version 1.47.0, hours later, turned on the rest ([the pull request](https://github.com/jthingelstad/kubb.thingelstad.xyz/pull/315)): three house pitches, Beginner, Club and Pro, always open with bots in the empty seats, a list called Playing now, badges for a signed-in player, and names built a word at a time. The computer became a bot. On December 9 Kid mode left the game in version 1.51.0, and version 1.56.0 dropped the Games setting, so every START is one game ([What’s new](https://throwingwood.com/changelog/)). A profile’s picture is [one of 28 pictures](#artifact-profile-picture-picker.png), and each badge has a picture at each level. [All of them](#artifact-art-contact-sheet.png) are drawn by a tool from the engine’s own pieces ([the pull request](https://github.com/jthingelstad/kubb.thingelstad.xyz/pull/341)).

December 10 was about pitches. Since version 1.74.0 [a pitch is made once](#artifact-make-a-pitch.png), with its scene, who can find it and an optional PIN of four numbers, and [its lobby](#artifact-lobby-pitch-made.png) shows those as settled while the host still sets each game’s options ([the pull request](https://github.com/jthingelstad/kubb.thingelstad.xyz/pull/370)). Without an account a player starts a Quick Pitch for the people sent its link. Version 1.75.0 runs engine 3.0 beside 2.1 and 1.13, so the apps in the App Store still join ([the pull request](https://github.com/jthingelstad/kubb.thingelstad.xyz/pull/374)), and 1.77.0 lists Your pitches on the home ([the pull request](https://github.com/jthingelstad/kubb.thingelstad.xyz/pull/377)). Since 1.79.0 every player, pitch and game has a tag, such as #K7QM3RXT, and Find by tag opens any of them ([the pull request](https://github.com/jthingelstad/kubb.thingelstad.xyz/pull/384)). Since 1.80.0 a signed-in player may type a name for themselves and for a pitch, and the game checks that it is family friendly ([the pull request](https://github.com/jthingelstad/kubb.thingelstad.xyz/pull/391)). [The badge list](#artifact-badges-2026-12-11.json) is served from the site since 1.78.0, with six badges the engine does not hold ([the pull request](https://github.com/jthingelstad/kubb.thingelstad.xyz/pull/381)). Someone watching a pitch can holler too, in a Crowd line along the top.
