---
title: 'Kubb: Throwing Wood on the web'
site_name: 'Kubb: Throwing Wood'
summary: 'The Playdate game Kubb: Throwing Wood in a web browser: a match on a link with friends, a match against the computer, or the practice pitch, thrown with three timed taps in place of the crank. Anyone can watch an open game and move the camera round the pitch. It runs the Kubb Engine, and a phone running the iPhone game can join its pitches. Since December 4, 2026, the game is at play.throwingwood.com. A player can sign in for a profile, badges, chips and pitches that last, and a guest plays without. Version 4.0.0, on December 24, added three more games beside Kubb, Baseball Kubb, Speed Kubb and Power Kubb, and since December 27 the pitch server plays a shared match itself.'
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
---

Kubb: Throwing Wood on the web is the [Playdate game](/things/kubb-throwing-wood/) in a web browser. The Playdate game’s own code runs in it, unchanged: the geometry, the physics, the rules, the throwing order, the computer thrower and the [Planet Kubb Notation](/things/planet-kubb-score/). It is compiled as Lua 5.4 in WebAssembly, so the same throw gives the same result in every browser.

There are three ways to play. With friends, on a pitch at a link: whoever opens it takes a seat in the lobby, up to six a side, and a bot can take a seat no one has. Against bots in the Backyard, on the player’s own device, with no signal needed. Or on the practice pitch, throwing at the king alone.

A throw is three taps in time. THROW starts the backswing, POWER stops it at the distance, and RELEASE lets go as a ring crosses the solid mark. The target circle is dragged on the pitch, and while someone aims, everyone else watches. On the first day the crank was a dial, wound back with a drag, and the only shouts were NICE!, OOH! and TOK!

It wears the Playdate game’s Woodcut in colour: black outlines and hard shadows, a green pitch, Team A in marigold and Team B in violet, TOK! and KLAK! bursts, and the recorded knocks of wood. A player can sign in, for a profile, badges and chips, and a guest plays without.

Jamie asked for the Playdate game on the web, the same game with something of the web added, and Claude built it in one day, November 15, 2026, while the Playdate game was at its release candidate. Jamie made the design calls that day: teams picked in a lobby, a match, the computer and an open pitch, Woodcut in colour, and live and listed. [The captures of that evening](/posts/kubb-throwing-wood-web-launch/) are kept.

On November 16 a tester sent a report from inside it: six batons at one field kubb, and every one missed. A match here is kept as the actions its players sent, so this one could be replayed exactly, and the replay is kept until November 17, 2027. It is the match in [the gadget](#gadget).

On November 17 it moved to its own domain, [throwingwood.com](https://throwingwood.com/), and the old address sends visitors there. The same day the game’s core came out of the Playdate game as [the Kubb Engine](/things/kubb-engine/), with the session and the room that had been written for the web, and the web began carrying the engine from its tagged releases. Since that day [the iPhone game](/things/kubb-throwing-wood-iphone/) plays the same engine, so a phone and a browser can play opposite sides of one match.

The throw was remade four times. On November 19 the controls were [made for a hand](/posts/kubb-throwing-wood-controls-for-a-hand/), with a clock or a linear meter as the player’s choice. Jamie, that day: “I’m considering a player preference for a circular meter (clock) versus a linear meter ... The logic is the same to me. Just a choice if you want to spin your thumb or crank -- or use a different hand to flick” ([the site’s notes](https://github.com/jthingelstad/kubb.thingelstad.xyz/blob/main/docs/CLIENT.md)). A third way, Direct, came on December 1. On December 4 the three became [one throw](/posts/kubb-throwing-wood-web-one-throw/), a pull, a let-go and a tap ([the pull request](https://github.com/jthingelstad/kubb.thingelstad.xyz/pull/240)). Ten days later the pull went too, and [the throw](/artifacts/kubb-throwing-wood-web/throw-and-emotes.png/) has been three taps since ([the pull request](https://github.com/jthingelstad/kubb.thingelstad.xyz/pull/471)). Since engine 3.2, on December 17, [it says EARLY, ON TIME or LATE](/artifacts/kubb-throwing-wood-web/timed-throw-3.2.png/) at the release, and since version 4.0.0 [a hand](/artifacts/kubb-throwing-wood-web/the-hand.png/) swings the baton through the taps.

On the afternoon of November 20 throwingwood.com became [the home of the whole game](/posts/kubb-throwing-wood-home-site/), not only of the web version, with pages for the iPhone app, the Playdate game and the Kubb Engine. Four more versions followed that day. One brought [scenes](/posts/kubb-throwing-wood-web-scenes/), Night and Neon beside the Day, which were a look only then. The last brought [observer mode and a free camera](/posts/kubb-throwing-wood-web-observer/). Jamie asked for it: “I want to allow an observer to view open games that people are playing” ([the site’s notes on watching](https://github.com/jthingelstad/kubb.thingelstad.xyz/blob/main/docs/OBSERVER.md)). An observer is in step at once, even in the middle of a match, and can never throw or become the host.

Live play has had three homes. Version 0.9.0, on November 21, moved it from the WebSocket rooms to a pitch server on Cloudflare, a Worker with a Durable Object for each pitch and one for the lobby ([the pull request](https://github.com/jthingelstad/kubb.thingelstad.xyz/pull/100)). For five weeks that server ran no engine and passed on only actions: the thrower’s browser decided each throw, and every other browser replayed it. Since version 4.0.28, on December 27, the pitch server plays a shared match itself, the computers, the clock and the result ([the design](/artifacts/kubb-throwing-wood-web/server-games.md/), [the pull request](https://github.com/jthingelstad/throwingwood-web/pull/1012)).

Version 1.0.0 came on November 22, on engine 1.0.0, the last of ten versions that day ([the pull request](https://github.com/jthingelstad/kubb.thingelstad.xyz/pull/124)). Since November 27 one page, [What’s new](/artifacts/kubb-throwing-wood-web/whats-new.png/), lists every version of the web game, the apps, the Playdate game and the engine. By November 29 there were [nine scenes](/posts/kubb-throwing-wood-web-nine-scenes/), and the pitch shows the ground the pieces meet, from roots at the campsite to footprints on the beach.

On December 4 the game got an address of its own, [play.throwingwood.com](https://play.throwingwood.com/), and the pages about it stayed at throwingwood.com ([the pull request](https://github.com/jthingelstad/kubb.thingelstad.xyz/pull/246)). A pitch also began to keep every game played on it, each with its own replay and link.

In the second week of December it became a place with people in it. Accounts came on December 8: a player signs in with an email address for a profile and badges, and a guest plays as before ([the pull request](https://github.com/jthingelstad/kubb.thingelstad.xyz/pull/310)). Two days later [a pitch is made once](/artifacts/kubb-throwing-wood-web/make-a-pitch.png/) and lasts, and every player, pitch and game has a tag, such as #K7QM3RXT. On December 11 the first screen became [Pick a pitch](/artifacts/kubb-throwing-wood-web/pick-a-pitch.png/), and the web took the apps’ version numbers, so the next release was 3.0.4. [The pictures of those days](/posts/kubb-throwing-wood-web-pitches-and-tags/) are kept. The next morning Jamie wrote in the Weekly Thing about the multiplayer layer he had been adding that week: [“I’ve thought many times that the complexity of this solution would require a team of dozens of engineers in the past, and it would have taken months and months of work.”](https://weekly.thingelstad.com/archive/357/)

On December 14 chips and emotes were turned on for every player ([the pull request](https://github.com/jthingelstad/kubb.thingelstad.xyz/pull/459)). A match pays [chips](/artifacts/kubb-throwing-wood-web/locker.png/), and chips buy emotes in [the Shop](/artifacts/kubb-throwing-wood-web/shop.png/), kubbs, kings and batons that act out a feeling with a sound of their own. There are 72, and eight come free. The same day the highlight reels, short videos of a match’s best throws that had gone live on the night of November 19, were taken out, and replays stayed.

Since December 19 the game plays with [a controller or a keyboard](/posts/kubb-throwing-wood-web-controllers-and-watchers/). Version 4.0.0 went live late on December 24, on engine 4.1.3 ([the pull request](https://github.com/jthingelstad/throwingwood-web/pull/943)). Home now asks which game: [Kubb, Baseball Kubb, Power Kubb or Speed Kubb](/artifacts/kubb-throwing-wood-web/choose-a-mode.png/), the engine’s three [game modes](/posts/kubb-engine-4-1-0/), and the game speaks seven languages ([the captures](/posts/kubb-throwing-wood-web-4-0-0/)). The next day guests began to play every mode with friends, and since December 27 it runs [the engine’s physics in C](/posts/kubb-engine-physics-in-c/) and [a pitch plays every mode](/artifacts/kubb-engine/whats-new-december-27.png/), with up to twelve in Kubb 99 and King Race.

Every version is listed in [What’s new](https://throwingwood.com/changelog/) on the game’s site. Each step is in [the posts](#posts) below, with its pictures.
