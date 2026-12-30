---
title: Kubb Engine
summary: 'The rules, physics, notation and session of Kubb: Throwing Wood, as pure Lua. It was taken out of the Playdate game on November 17, 2026, and each release is a tag that the Playdate, web and iPhone games carry byte for byte. Its computer thrower is tuned against 150 tournament games, and since version 1.1.0 it can also keep score of a real game. Since version 2.1.0, on December 8, its major and minor version are the app release that carries it. Since 4.0.0, on December 21, another game can be played on its pitch as a game mode, and since 4.1.8, on December 27, its physics also runs in C.'
collection: Games
status: active
url: https://throwingwood.com/engine/
started: '2026-11-17'
topics:
  - play
  - agents
sources:
  - kind: website
    url: https://throwingwood.com/engine/
    role: reference
  - kind: github
    repository: jthingelstad/kubb-engine
    role: implementation
connections:
  - to: kubb-throwing-wood
    label: was taken out of
    detail: The core began inside the Playdate game on November 13, 2026, and came out of it on November 17 with its history. The Playdate game now carries the engine’s core from a tagged release.
    source: https://github.com/jthingelstad/kubb-engine
  - to: planet-kubb-score
    label: writes its games in
    detail: The engine’s notation writer saves every match as a game file in Planet Kubb Notation, and its tests read each one back with the notation’s own grammar. Since November 21, 2026, it writes Notation 2, and its record mode keeps score of a real game in it.
    source: https://thingelstad.xyz/things/planet-kubb-score/
face: levels.png
story:
  color: '#8c3510'
  introduction: One game, three screens, the same throw.
  engineering:
    - Pure Lua 5.4 with no drawing, input, network or file access. A client brings those and talks to the engine through one call, kubbCall, with JSON in and out.
    - 'Three parts: the core (rules, physics, the throw, the computer thrower and the notation), the session (a practice pitch or a match behind that one call) and the room (a shared pitch’s document and who may act in it).'
    - Each release is a tag. A client copies a tagged release byte for byte and checks every file against the sha256 in that release’s engine.json, so a copy that drifts fails its own tests.
    - The reference results are WebAssembly’s, from wasmoon 1.16.0 with musl’s math. Golden matches keep a hash after every action, 34 matches and 1,289 actions at 1.13.0 and 32 and 1,245 at 3.0.0, once the two Kid matches had left, and 32 and 1,159 at 3.1.0, and 34 and 1,233 at 3.3.0, and a change that moves one needs a new minor version. From 1.10.0 a minor version loads no match, save or replay made on an older one.
    - Since 1.5.0 every copy of the engine in a shared match checks each action it is sent before applying it, and a match offered from outside is rebuilt from its start and its log.
    - Record mode, since 1.1.0, uses no physics. It keeps a real game’s state from a list of events a scorer enters, and an edit or an undo plays the list again from the setup.
    - A game may carry several engines, and each match runs on its own. A shared pitch plays on the newest version that the host and every player carry, so an older build can still join.
    - Since 1.13.5 the engine holds each kubb, king, baton and stake as one closed mesh with its paint, as flat arrays of positions, normals and triangles a client can draw as they are. The king’s crown is two V grooves sawn across its top each way, and the physics still plays the king as its flat-topped box. Since 1.13.7 it also holds what each scene paints, and since 1.13.8 the pitch’s lines and the sets’ names.
    - Since 1.13.11 and 1.13.12 a host can serve the engine a newer release’s name words and the game’s look, the scenes’ colours and the pieces’ paint, as documents. Each is checked strictly and refused whole when it fails, and a served look moves no golden hash.
    - From 2.0 the engine’s major and minor version are the app release that carries it. App 2.0.0 carries engine 1.13.10, so there is no engine 2.0, and a client keeps the last release’s engine beside the new one while older apps are in the App Store.
    - Since 2.1.0 the engine counts badges. It rebuilds a finished match from its log, gives each seat’s facts, and turns stored facts into badges at Beginner, Club and Pro. No match reads a badge, so no hash moves.
    - 'Since 3.0.0 a pitch’s scene, who can join and name are written once, by setPitch, when the pitch is made, and a game’s options stay the host’s. Since 3.0.1 the engine checks the shape of a name a signed-in player types, and since 3.0.2 the form of a tag, # and 8 characters.'
    - 'Since 3.1.0 a person’s or a bot’s plan for a close throw is a curve of its own: within 1.5 meters of the line the baton is released 6 degrees up from a low hand, the extra speed fades out over the next half meter, and from two meters the normal plan applies.'
    - 'Since 4.0.0 a game mode is one folder outside the core, and since 4.0.3 a mode’s game can be a race: each player’s lane is a whole session of its own, a lane’s action carries the lane and its time in milliseconds since GO, and every order of the log gives one hash.'
    - Since 4.1.0 the computer times POWER and RELEASE on the hand a person throws with. With the version held at 4.0, that change alone moved 32 of 35 golden games and four winners.
    - Since 4.1.8 the world’s step is also in C, written out from the Lua by a tool, so the Lua stays the one source. A client that builds the C runs whole throws in it, in about a tenth of the time and to the same last bit, and hands a throw back to the Lua when its tables are too small. On the web the engine’s own module, Lua 5.4 with the C in it, takes the place of wasmoon in a client.
    - Since 4.2.0 one session on a server can play a whole match, with every computer, every landing and the clock, while each app plays its own part and is told the rest. Since 4.3.0 a pitch plays any mode, with up to twelve players.
    - Physics measuring tools sit beside the tests, a fuzzer, a comparison with MuJoCo, a reader for tournament game files and the Kubb Gym, and none of them changes the game.
  stack:
    - Lua 5.4
    - C
    - WebAssembly
    - wasmoon
    - musl
    - Node
  source: https://github.com/jthingelstad/kubb-engine
  sourceLabel: Read the engine
  related:
    - kubb-throwing-wood
    - kubb-throwing-wood-web
    - kubb-throwing-wood-iphone
    - planet-kubb-score
  started: Taken out of the Playdate game November 17, 2026
  questions:
    - How can a phone and a browser throw exactly the same baton?
    - What decides whether a change is a new version?
    - How close is the computer to tournament players?
bundles:
  - id: releases
    title: A release and its checks
    caption: Files from the engine’s repository at its tag v0.7.1, November 19, 2026, as they are there.
  - id: engine-page
    title: The engine’s own page
    caption: 'The top of throwingwood.com/engine/ on the afternoon of November 20, 2026.'
  - id: levels
    title: The computer’s levels
    caption: The count of November 17, 2026, once the computer’s three levels were set against the tournament games. The chart was drawn for this page from the figures in the engine’s notes.
artifacts:
  - file: engine-0.7.1.json
    bundle: releases
    title: What a client checks its copy against
    caption: The engine’s name and version, where its core, session and room were taken from, a sha256 for each of its 53 Lua files, and one for the whole engine as a single bundle.
    date: '2026-11-19'
    source: https://github.com/jthingelstad/kubb-engine/blob/v0.7.1/engine.json
  - file: golden-hashes.json
    bundle: releases
    title: The golden matches
    caption: Twelve matches the computer plays against itself, on grass, sand and snow, with no wind, light wind and strong wind, each team throwing first, and the hash of the match after each of their 437 throws. Every release replays them in WebAssembly and must agree with every one, or say in its version that it does not.
    date: '2026-11-18'
    source: https://github.com/jthingelstad/kubb-engine/blob/v0.7.1/tests/golden/hashes.json
  - file: versioning.md
    bundle: releases
    title: The version rules
    caption: What a major, a minor and a patch release mean, why two players share a match only on the same major and minor version, and a note for each release from 0.2.0 to 0.7.1.
    date: '2026-11-19'
    source: https://github.com/jthingelstad/kubb-engine/blob/v0.7.1/docs/VERSIONING.md
  - file: determinism.md
    bundle: releases
    title: Why the reference is WebAssembly
    caption: Why every browser gets the same floats, what a native host has to build to agree with them, and how far stock Lua on a Mac strays, measured on November 17, 2026.
    date: '2026-11-17'
    source: https://github.com/jthingelstad/kubb-engine/blob/v0.7.1/docs/DETERMINISM.md
  - file: engine-page.png
    bundle: engine-page
    title: The Kubb Engine, for a reader
    caption: '“A baton clips a corner. One kubb tips into the next. KLAK. The engine is the code that decides where the wood goes.” Under it: one engine, three games, and the checks against real kubb, 150 tournament games, 220 moments on video and 1,063 physics tests.'
    date: '2026-11-20'
    source: https://throwingwood.com/engine/
  - file: levels.png
    bundle: levels
    title: Beginner, club and pro against the tournaments
    caption: The 150 tournament games in blue and 150 matches at each of the computer’s levels in three shades, light to dark. Pro misses a field kubb as often as tournament players do and fells a base kubb from 8 meters as often; what it still does not do is take two or three kubbs with one baton. A game runs 8.9 turns in the tournaments, 17.8 at pro, 20.5 at club and 25.2 at beginner.
    date: '2026-11-17'
---

The Kubb Engine is Kubb: Throwing Wood with the screen taken away. It is pure Lua: the rules of a match, the physics of batons, kubbs and the king, the throw, the computer thrower, and the writer that saves every match in [Planet Kubb Notation](/things/planet-kubb-score/). It draws nothing, reads no buttons and touches no network or file. A game brings those, and asks the engine everything else through one call.

It began on November 13, 2026, as the core of [the Playdate game](/things/kubb-throwing-wood/), and on November 17 it came out of it, history and all, along with the session and the room from [the game on the web](/things/kubb-throwing-wood-web/). The session holds a practice pitch or a match; the room holds a shared pitch and who may act in it. Three games run it now: the Playdate game, which takes the core, and the web game and [the iPhone game](/things/kubb-throwing-wood-iphone/), which take all of it.

Each release is a tag, and a tag is never moved. A game copies a tagged release byte for byte and never edits its copy; [a manifest](/artifacts/kubb-engine/engine-0.7.1.json/) gives a sha256 for every file, and each game’s tests fail when its copy does not match. A version number says something exact. [The rules](/artifacts/kubb-engine/versioning.md/) make a patch a change that leaves every result the same, a minor version anything that could change where a baton lands, and a major version a change to what a game stores or sends. Two players may share a match only when their engines agree on the first two numbers. Since December 8 [those two numbers are the release](/artifacts/kubb-engine/versioning-3.0.3.md/) of the app that carries the engine, so 1.13 was followed by 2.1.0.

That matters because a phone and a browser have to agree on every throw, to the last bit. The physics calls sine, cosine and square root thousands of times a throw, and a difference in the last digit of one grows into a different landing within a few throws. So [the reference](/artifacts/kubb-engine/determinism.md/) is one platform: Lua 5.4 compiled to WebAssembly, whose math is musl’s, the same bytes in every browser. [Golden matches](/artifacts/kubb-engine/golden-hashes.json/), twelve of them at first and 35 by version 4.1.0, keep a hash of the match after every throw, and every release is played against them. The iPhone game builds musl’s math into its own Lua and matches the web hash for hash. The Playdate’s 32-bit floats never agree with either, so it plays alone.

The computer’s throwing is tuned against real play. Jamie, on November 15: “in a tournament I would have hit all five down with one baton” ([the engine’s notes](https://github.com/jthingelstad/kubb-engine/blob/main/docs/notes/real-games.md)). The 150 games recorded in Planet Kubb Notation were all played at tournaments, many of them late in a bracket. A tool reads those game files and 150 matches the computer plays against itself, and counts both the same way.

The [first count](/artifacts/kubb-throwing-wood/real-games-before.txt/), on November 16, showed where the game and the tournaments parted. With a field kubb standing, tournament players took two or more with one baton 26 times in 100; the computer 7, and its games ran 22 turns to their 9. It had drilled every kubb at the same mark. It now drills each into the clear spot beside the last and aims its batons down the line, and in [the count after](/artifacts/kubb-throwing-wood/real-games-after.txt/) it takes two or more 22 times in 100.

That evening three checks were built: a fuzzer that holds thousands of random throws to rules any physics has to keep, a second engine, [MuJoCo](https://mujoco.org/), run beside the game’s own on 1,063 small cases, and throws from public Kubb videos measured frame by frame. [The three agreed](/things/kubb-throwing-wood/#artifacts-three-checks): pieces slid too far once they landed or were struck, and MuJoCo showed why, friction missing from part of each impact. The fixes went in that night, each measured by all three first.

On November 17 the computer got three levels. The tournament games are the mark for pro (Jamie: “there is no professional kubb. So that is essentially the best kubb there is,” in [the same notes](https://github.com/jthingelstad/kubb-engine/blob/main/docs/notes/real-games.md)), and club and beginner sit below them. [In the count](/artifacts/kubb-engine/levels.png/), pro misses a field kubb about as often as tournament players and fells a base kubb from 8 meters as often.

Testers’ reports changed the throw as well. Version 0.8.0 came from one: two batons at a field kubb a step away, and it stayed standing. Jamie, that day: “Real player when hitting a field Kubb that close will hit it low and hard in an attempt to roll the Kubb into other field kubbs” and “players miss when they attempt to overpower those throws” ([the pull request](https://github.com/jthingelstad/kubb-engine/pull/14)). A close throw became low and firm, and since 3.1.0, on December 14, it is [a low, hard drive](/artifacts/kubb-engine/close-drive-3.1.0.md/). By 0.9.0, on November 20, a game [against the tournament games](/artifacts/kubb-engine/real-games-0.9.0.png/) ran 15.6 turns to their 8.9, and batons at field kubbs missed 25.1 percent of the time against their 24.7.

Jamie, introducing the game on November 25: “I am serious about Kubb, and Throwing Wood is also serious about Kubb.” ([his post](https://www.thingelstad.com/2026/11/25/introducing-kubb-throwing-wood.html)).

Version 1.0.0, on November 22, is its first major version ([the pull request](https://github.com/jthingelstad/kubb-engine/pull/54)). Two days later 1.1.0 gave the engine a second job, [record mode](/artifacts/kubb-engine/record-mode-1.1.0.md/): a scorer at a real game says what was seen, throw by throw, and the engine keeps the game’s state under the U.S. Championship rules and writes it as Planet Kubb Notation 2. From 1.5.0, on November 28, every copy of the engine in an online match checks each move it is sent, and [Security and trust](/artifacts/kubb-engine/security-1.7.0.md/) sets out what it checks and what it cannot.

The ground was tried three ways. At the end of November each pitch got ground of its own, and on Beach a landing moved the loose sand and the craters stayed. Version 1.10.0, on December 1, took the wear back out ([the pull request](https://github.com/jthingelstad/kubb-engine/pull/117)), and 1.11.0, the next day, made every pitch flat ([the pull request](https://github.com/jthingelstad/kubb-engine/pull/119)). Two studies had measured the slopes and bumps each pitch was given, and at their size they moved a drilled kubb no more than a change of 0.1 percent in the speed of the throw does. What sets one pitch apart from another is now how its ground treats the wood: sand stops it, foam damps it, packed snow lets it slide and grass grips.

From version 1.13.5, on December 4, the engine holds the wood itself. Each kubb, king and baton is one closed 3D mesh with its paint ([the pull request](https://github.com/jthingelstad/kubb-engine/pull/131)), and the engine’s page [draws those models](/artifacts/kubb-engine/pieces-3d.png/), to be turned with a drag. Since 3.2.0, on December 17, the games and the engine share [one set of rounded pieces](/artifacts/kubb-engine/pieces-3.2.0.md/): a kubb of 400 grams, a baton of 250 and a king of 1,200.

Version 4.0.0, on the evening of December 21, opened the engine to game modes: another game played on Kubb’s pitch, throw and physics ([the pull request](https://github.com/jthingelstad/kubb-engine/pull/180)). [A mode](/artifacts/kubb-engine/modes-4.0.3.md/) lives in one folder outside the core. In [a race](/artifacts/kubb-engine/races-4.1.3.md/) every player has a lane that is a whole session, and the lanes’ actions give one hash in any order. Two days later, in 4.1.0, the computer began to time its throw on the hand a person throws with ([the pull request](https://github.com/jthingelstad/kubb-engine/pull/220)), which moved 32 of 35 golden games and four winners.

On December 27 the physics moved to C. In 4.1.8 a tool writes the Lua’s arithmetic out as C, so a throw takes about a tenth of the time and lands to the same last bit ([the pull request](https://github.com/jthingelstad/kubb-engine/pull/236), [the document](/artifacts/kubb-engine/native-4.3.4.md/)). On the web, whole games ran [12 to 23 times faster](/artifacts/kubb-engine/physics-in-c-web.png/). The same day 4.2.0 let a match run on a server, and 4.3.0 put up to twelve players on a pitch in any mode. Jamie [wrote about the work](https://www.thingelstad.com/2026/12/28/optimizing-throwing-woods-kubb-engine.html) the next day.

Every release is in [the posts](#posts) below, with its files. The engine has a page of its own on the game’s site: [The Kubb Engine](https://throwingwood.com/engine/) sets out for a reader how its throws are checked, against score sheets, video of real play and a second physics simulator.
