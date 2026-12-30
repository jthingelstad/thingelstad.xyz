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
  - id: release-0-9-0
    title: 'Release 0.9.0, against the real games'
    caption: Files from the engine’s repository at its tag v0.9.0, November 20, 2026, as they are there, and a chart drawn for this page from the table in its pull request.
  - id: engine-page
    title: The engine’s own page
    caption: 'The top of throwingwood.com/engine/ on the afternoon of November 20, 2026.'
  - id: levels
    title: The computer’s levels
    caption: The count of November 17, 2026, once the computer’s three levels were set against the tournament games. The chart was drawn for this page from the figures in the engine’s notes.
  - id: version-1
    title: 'Versions 1.0.0 to 1.9.0'
    caption: Files from the engine’s repository at its tags v1.0.0, v1.1.0, v1.7.0 and v1.9.0, November 22 to 30, 2026, as they are there.
  - id: version-1-13
    title: 'Versions 1.10.0 to 1.13.0'
    caption: Files from the engine’s repository at its tag v1.13.0, December 2, 2026, as they are there, and a chart drawn for this page from the figures in the release notes of version 1.12.0.
  - id: wood
    title: 'One block of wood: 1.13.5 to 1.13.10'
    caption: A capture of the engine’s page on throwingwood.com on December 8, 2026, and the Wood section of the engine’s session notes at its tag v1.13.10, December 5, 2026, cut out as it is there.
  - id: version-3
    title: 'Versions 2.1.0 to 3.0.3'
    caption: 'Files from the engine’s repository at its tag v3.0.3, December 10, 2026, as they are there, and the look that play.throwingwood.com served on December 11, 2026.'
  - id: version-3-1
    title: 'Versions 3.0.4 to 3.1.1'
    caption: 'Files from the engine’s repository at its tags v3.1.0 and v3.1.1, December 14, 2026. Two are cut out of longer files, as they are there.'
  - id: version-3-2
    title: 'Version 3.2.0'
    caption: 'Files from the engine’s repository at its tag v3.2.0, December 17, 2026. Two are cut out of longer files, as they are there.'
  - id: version-3-3
    title: 'Versions 3.2.1 to 3.3.2'
    caption: 'Files from the engine’s repository at its tags v3.3.0 and v3.3.2, December 20 and 21, 2026. One is cut out of a longer file, as it is there.'
  - id: version-4-0
    title: 'Version 4.0, game modes'
    caption: 'Files from the engine’s repository at its tag v4.0.3, the evening of December 21, 2026. One is cut out of a longer file, as it is there.'
  - id: version-4-1
    title: 'Versions 4.0.4 to 4.1.3'
    caption: 'Files from the engine’s repository at its tag v4.1.3, made on the night of December 24, 2026. One is cut out of a longer file, as it is there.'
  - id: version-4-3
    title: 'Versions 4.1.4 to 4.3.4: the physics in C'
    caption: 'Files from the engine’s repository at its tag v4.3.4, made on the night of December 27, 2026, three charts from the post Jamie wrote about the work the next day, and a capture of What’s new at throwingwood.com taken on December 29. One file is cut out of a longer one, as it is there.'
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
  - file: real-games-0.9.0.png
    bundle: release-0-9-0
    title: 0.8.2 and 0.9.0 against the tournaments
    caption: The 150 tournament games in blue, 150 matches on engine 0.8.2 in gray and 150 on 0.9.0 in orange. Batons at field kubbs miss 25.1 percent of the time on 0.9.0, where they had missed 31.3, against the tournaments’ 24.7. A game runs 15.6 turns, down from 24.1; in the tournaments it runs 8.9.
    date: '2026-11-20'
    source: https://github.com/jthingelstad/kubb-engine/pull/18
  - file: engine-0.9.0.json
    bundle: release-0-9-0
    title: What a client checks its copy against, at 0.9.0
    caption: The same manifest three days on, with a sha256 for each of its 55 Lua files and one for the whole engine as a single bundle.
    date: '2026-11-20'
    source: https://github.com/jthingelstad/kubb-engine/blob/v0.9.0/engine.json
  - file: golden-hashes-0.9.0.json
    bundle: release-0-9-0
    title: The golden matches, at 0.9.0
    caption: Thirteen matches and the hash of each after every one of their 523 actions. The thirteenth, added in 0.8.0, has a person throw at field kubbs from 0.35 to 2 meters. A minor version brings a new set, and 0.9.0 is one.
    date: '2026-11-20'
    source: https://github.com/jthingelstad/kubb-engine/blob/v0.9.0/tests/golden/hashes.json
  - file: versioning-0.9.0.md
    bundle: release-0-9-0
    title: The version rules, at 0.9.0
    caption: The rules as they stood at 0.9.0, with how a game carries several engines, what a game shows as its version, and a note for each release up to 0.9.0.
    date: '2026-11-20'
    source: https://github.com/jthingelstad/kubb-engine/blob/v0.9.0/docs/VERSIONING.md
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
  - file: engine-1.0.0.json
    bundle: version-1
    title: The manifest of 1.0.0
    caption: The engine’s name and version, where its core, session and pitch were taken from, a sha256 for each of its 64 Lua files, and one for the whole engine as a single bundle.
    date: '2026-11-22'
    source: https://github.com/jthingelstad/kubb-engine/blob/v1.0.0/engine.json
  - file: record-mode-1.1.0.md
    bundle: version-1
    title: Record mode
    caption: 'How the engine scores a real game of kubb throw by throw: the host says what was seen, the engine keeps the game’s state under the U.S. Championship rules, warns when a game breaks one, and writes Planet Kubb Notation 2. The game is its setup and a list of events, and an edit or an undo is a rebuild.'
    date: '2026-11-24'
    source: https://github.com/jthingelstad/kubb-engine/blob/v1.1.0/docs/RECORD.md
  - file: security-1.7.0.md
    bundle: version-1
    title: Security and trust
    caption: 'What the engine believes, what it checks and what it cannot check in an online match: who it trusts, an action from another player, a state it is offered, a snapshot or replay from outside, the blind throw to go, the caps, and what the engine cannot do.'
    date: '2026-11-28'
    source: https://github.com/jthingelstad/kubb-engine/blob/v1.7.0/docs/SECURITY.md
  - file: golden-hashes-1.9.0.json
    bundle: version-1
    title: The golden matches of 1.9.0
    caption: The 34 golden matches of version 1.9.0, each with its name, its start, its turns, its winner and a hash after every action, 1,353 hashes in all.
    date: '2026-11-30'
    source: https://github.com/jthingelstad/kubb-engine/blob/v1.9.0/tests/golden/hashes.json
  - file: changelog-1.9.0.md
    bundle: version-1
    title: 'The changelog, to 1.9.0'
    caption: Every release of the engine, newest first, from 1.9.0 on November 30, 2026, back to 0.2.0 on November 17, each with what changed and why. Five of them quote Jamie’s own words on the change.
    date: '2026-11-30'
    source: https://github.com/jthingelstad/kubb-engine/blob/v1.9.0/CHANGELOG.md
  - file: spun-drill-1.12.0.png
    bundle: version-1-13
    title: 'A spun drill, before and after 1.12.0'
    caption: 'How far to one side a drilled kubb thrown with spin comes to rest from its mark, the largest mean of any spin, in seven scenes, on engine 1.11.0 in blue and 1.12.0 in orange. Park falls from 11.6 centimeters to 3.5, Snow from 8.8 to 1.6 and Mars from 53.4 to 10.0. The Court’s 7.1 is its drill with no spin; every spun one there is within 6.'
    date: '2026-12-02'
    source: https://github.com/jthingelstad/kubb-engine/pull/124
  - file: engine-1.13.0.json
    bundle: version-1-13
    title: The manifest of 1.13.0
    caption: The engine’s name and version, where its core, session and pitch were taken from, a sha256 for each of its 76 Lua files, and one for the whole engine as a single bundle.
    date: '2026-12-02'
    source: https://github.com/jthingelstad/kubb-engine/blob/v1.13.0/engine.json
  - file: golden-hashes-1.13.0.json
    bundle: version-1-13
    title: The golden matches of 1.13.0
    caption: 'The 34 golden matches of version 1.13.0, each with its name, its start, its turns, its winner and a hash after every action, 1,289 hashes in all. Court, Mars, Night and Beach have matches of their own, and one is a game kept in record mode.'
    date: '2026-12-02'
    source: https://github.com/jthingelstad/kubb-engine/blob/v1.13.0/tests/golden/hashes.json
  - file: pieces-3d.png
    bundle: wood
    title: 'The pieces, in 3D'
    caption: 'The “One block of wood” part of the engine’s page: a king with a carved gold crown, a navy band and two red stripes, a kubb with the same band and stripes beside it, and a baton lying on the grass. The page says “These are the engine’s own models. The game on Apple Vision Pro draws exactly these. Drag to turn them.”'
    date: '2026-12-08'
    source: https://throwingwood.com/engine/#pieces
  - file: wood-1.13.10.md
    bundle: wood
    title: 'Wood, in the session notes'
    caption: 'How a client asks the engine for a piece. wood.piece answers a kubb, king, baton or stake as one mesh with its paint, wood.sets the painted sets, wood.field the pitch’s lines and stakes, and wood.palette what each scene paints. The king’s crown is “two V grooves sawn across it each way”, 0.073 of its height deep since 1.13.8.'
    date: '2026-12-05'
    source: https://github.com/jthingelstad/kubb-engine/blob/v1.13.10/docs/SESSION.md
  - file: versioning-3.0.3.md
    bundle: version-3
    title: 'The version rules, at 3.0.3'
    caption: 'The rules as they stood at 3.0.3. A new section, Versions follow the release, says the engine’s major and minor version are the app release that carries it, that app 2.0.0 carries engine 1.13.10 and so there is no engine 2.0, and that engines overlap again in a client while older apps are in the App Store. The release notes have moved to a changelog of their own.'
    date: '2026-12-10'
    source: https://github.com/jthingelstad/kubb-engine/blob/v3.0.3/docs/VERSIONING.md
  - file: badges-3.0.3.md
    bundle: version-3
    title: The badge rules
    caption: 'The 21 badges the engine counts, in four families, Throws, Matches, Together, and Rhythm and range, each with the count that Beginner, Club and Pro take and where that count came from. A bot’s seat earns nothing, a match on one device earns Throws and Matches only, and a season starts on the first Monday of a month. The notes carry lines of Jamie’s and a list of estimates left for him to review.'
    date: '2026-12-10'
    source: https://github.com/jthingelstad/kubb-engine/blob/v3.0.3/docs/BADGES.md
  - file: engine-3.0.3.json
    bundle: version-3
    title: The manifest of 3.0.3
    caption: 'The engine’s name and version, where its core, session and pitch were taken from, a sha256 for each of its 89 Lua files, and one for the whole engine as a single bundle.'
    date: '2026-12-10'
    source: https://github.com/jthingelstad/kubb-engine/blob/v3.0.3/engine.json
  - file: golden-hashes-3.0.3.json
    bundle: version-3
    title: 'The golden matches, at 3.0.3'
    caption: 'Thirty-two matches and the hash of each after every one of their 1,245 actions, recorded at 3.0.0. The two Kid matches, m18 and m19, left with Kid mode in 2.1.1. The 32 that remain play as they did at 1.13.0, and their hashes moved only because a match carries its engine’s major and minor version.'
    date: '2026-12-10'
    source: https://github.com/jthingelstad/kubb-engine/blob/v3.0.3/tests/golden/hashes.json
  - file: look-2026-12-11.json
    bundle: version-3
    title: The look the site serves
    caption: 'The document at play.throwingwood.com/look.json on December 11, 2026: the colours of the nine scenes and the five kubb sets, as integers, with the pieces’ paint and a hash. Since engine 1.13.12 a host serves it and a client lays it over the look it was built with, and a look that fails the engine’s check is refused whole.'
    date: '2026-12-11'
    source: https://play.throwingwood.com/look.json
  - file: close-drive-3.1.0.md
    bundle: version-3-1
    title: 'Driving from the advantage line'
    caption: 'The part of the engine’s notes on the throw that explains 3.1.0. At one meter 3.0 gave a bowl of 3.7 meters a second, and pulling harder lifted the baton, so putting pace behind a throw missed high. Now the hand is 23 centimeters above the ground, the baton leaves slightly downward and a clean swing gives 7 meters a second.'
    date: '2026-12-14'
    source: https://github.com/jthingelstad/kubb-engine/blob/v3.1.1/docs/notes/throw.md
  - file: golden-hashes-3.1.0.json
    bundle: version-3-1
    title: 'The golden matches, at 3.1.0'
    caption: 'Thirty-two matches and the hash of each after every one of their 1,159 actions, played again for 3.1.0 because its throws change. At 3.0.3 the same 32 matches took 1,245 actions.'
    date: '2026-12-14'
    source: https://github.com/jthingelstad/kubb-engine/blob/v3.1.0/tests/golden/hashes.json
  - file: changelog-3.1.1.md
    bundle: version-3-1
    title: 'Four releases in the changelog'
    caption: 'The changelog’s entries for 3.0.4, 3.0.5, 3.1.0 and 3.1.1. Each says first whether throws change, then which versions it can share a match with, then what a game that carries it has to do.'
    date: '2026-12-14'
    source: https://github.com/jthingelstad/kubb-engine/blob/v3.1.1/CHANGELOG.md
  - file: changelog-3.2.0.md
    bundle: version-3-2
    title: 'What 3.2.0 changed'
    caption: 'The entry for 3.2.0, cut from the engine’s changelog. Throws change for ARC, the automatic stance, close drives, inkasts and contact, and it shares a match only with 3.2.x. ARC sets the launch angle, a release before the mark pulls right and one after pulls left, and on grass a Pro expecting six or seven field kubbs opens near the corner.'
    date: '2026-12-17'
    source: https://github.com/jthingelstad/kubb-engine/blob/v3.2.0/CHANGELOG.md
  - file: pieces-3.2.0.md
    bundle: version-3-2
    title: 'The pieces, measured'
    caption: 'The top of the engine’s piece model for 3.2, up to the end of its notes on the release. A table gives each piece’s size and mass: a kubb of 70 by 70 by 150 millimeters and 400 grams, a baton 44 across and 300 long at 250 grams, a king of 90 by 90 by 300 at 1,200 grams, and a pin 19 across. The sizes are from the U.S. Championship Rules, and the masses are nominal, not scale readings.'
    date: '2026-12-17'
    source: https://github.com/jthingelstad/kubb-engine/blob/v3.2.0/docs/PIECES.md
  - file: golden-hashes-3.2.0.json
    bundle: version-3-2
    title: 'The golden matches, at 3.2.0'
    caption: 'The 32 matches every copy of 3.2.0 has to replay, with a hash for each of their 1,150 actions. The first, on grass, ends in seven turns with Team B the winner on 14 hits from 16 batons, where 3.1.0 had 12.'
    date: '2026-12-17'
    source: https://github.com/jthingelstad/kubb-engine/blob/v3.2.0/tests/golden/hashes.json
  - file: engine-3.2.0.json
    bundle: version-3-2
    title: 'The manifest of 3.2.0'
    caption: 'The engine’s name and version, where its core, session and pitch were taken from, a sha256 for each of its 95 Lua files, and one for the whole engine as a single bundle.'
    date: '2026-12-17'
    source: https://github.com/jthingelstad/kubb-engine/blob/v3.2.0/engine.json
  - file: changelog-3.3.md
    bundle: version-3-3
    title: 'What 3.2.1 to 3.3.2 changed'
    caption: 'Four entries cut from the engine’s changelog. In 3.2.1 the bots send emotes, each level in its own manner. Version 3.3.0 adds Kubb Stacking, a match option that is off by default, and makes a drill’s circle the place where the kubb lands. Versions 3.3.1 and 3.3.2 change no throw: the manifest lists all 162 calls, and the Playdate’s settings become a profile named handheld. The entries for 3.2.1 and 3.3.0 quote Jamie.'
    date: '2026-12-21'
    source: https://github.com/jthingelstad/kubb-engine/blob/v3.3.2/CHANGELOG.md
  - file: golden-hashes-3.3.0.json
    bundle: version-3-3
    title: 'The golden matches, at 3.3.0'
    caption: 'The 34 matches every copy of 3.3.0 has to replay, with a hash for each of their 1,233 actions. Two are new and have Kubb Stacking on: one on grass that Team B wins in nine turns, and one on sand that the computer wins in seven.'
    date: '2026-12-20'
    source: https://github.com/jthingelstad/kubb-engine/blob/v3.3.0/tests/golden/hashes.json
  - file: changelog-4.0.md
    bundle: version-4-0
    title: 'What 4.0.0 to 4.0.3 changed'
    caption: 'Four entries cut from the engine’s changelog, all from one evening. Version 4.0.0 adds game modes, the boundary another game is played through on Kubb’s pitch, throw and physics, and splits the repository into two lines, 3.x for the apps and 4.0 on main. Then 4.0.1 lets a mode hold several games, 4.0.2 gives one throw its own gravity and air, and 4.0.3 adds races, where every player throws at once on a lane of their own.'
    date: '2026-12-21'
    source: https://github.com/jthingelstad/kubb-engine/blob/v4.0.3/CHANGELOG.md
  - file: modes-4.0.3.md
    bundle: version-4-0
    title: 'Game modes'
    caption: 'The engine’s document on game modes, whole. A mode is another game played with the same pitch, throw and physics, and Kubb is the absence of one. A mode lives in one folder outside the core, so the Playdate never carries it. The document says how a match names its mode, how a service that runs no engine reads whose turn it is, what a race is, and that a mode still in preview has a revision number of its own.'
    date: '2026-12-21'
    source: https://github.com/jthingelstad/kubb-engine/blob/v4.0.3/docs/MODES.md
  - file: changelog-4.1.md
    bundle: version-4-1
    title: 'What 4.0.4 to 4.1.3 changed'
    caption: 'Nineteen entries cut from the engine’s changelog, from December 21 to the night of December 24. Speed Kubb gets a second game, Kubb 99, in which two to eight lanes race and the kubbs a lane knocks down land on its rivals. Baseball Kubb goes to six innings, with seven, eight or nine to choose. From 4.0.16 a throw can be three timed presses of a hand, and in 4.1.0 the computer times POWER and RELEASE on that hand in ordinary Kubb, which changed 32 of 35 golden games and four winners. The file dates 4.1.3 December 25; its tag was made at 9:46 the night before, Central time.'
    date: '2026-12-24'
    source: https://github.com/jthingelstad/kubb-engine/blob/v4.1.3/CHANGELOG.md
  - file: races-4.1.3.md
    bundle: version-4-1
    title: 'Races: a lane each, everyone at once'
    caption: 'The engine’s note on races, whole. Kubb takes turns on one pitch with one log. In a race every player throws at once, each on a lane that is a whole session of its own, and the first to the goal wins. King Race’s lane is Kubb with the turn taken out: the six batons come back after every baton. A lane’s action carries its lane and a time in whole milliseconds since GO, and two lanes’ actions commute, so every order of the same actions gives the same state and the same hash.'
    date: '2026-12-24'
    source: https://github.com/jthingelstad/kubb-engine/blob/v4.1.3/docs/notes/races.md
  - file: power-kubb-4.1.3.md
    bundle: version-4-1
    title: 'Power Kubb, measured'
    caption: 'The document in Power Kubb’s own folder, whole. It lists the eight moves and their prices, from Low G’s at 60 to Heal a Kubb at 380, and what the computers did with them on The Forge on December 21, over 60 games a figure. A side that bought won 41 of 60 at Beginner, 51 at Club and 48 at Pro against one that bought nothing. Bonus Baton is held to once a turn because, without that limit, a side won 56 of 60. Every game ended on the king.'
    date: '2026-12-24'
    source: https://github.com/jthingelstad/kubb-engine/blob/v4.1.3/modes/power/README.md
  - file: changelog-4.3.md
    bundle: version-4-3
    title: 'What 4.1.4 to 4.3.4 changed'
    caption: 'Eleven entries cut from the engine’s changelog, from December 25 to December 27. Kubb 99 goes onto a shared pitch for one to eight people in 4.1.4, and teammates take turns drilling in 4.1.7. In 4.1.8 the world’s step is also there in C, made from the Lua, and whole throws run in about a tenth of the time, to the same last bit. In 4.2.0 a kubb sent to a player in Kubb 99 lands when it is due, every 5 seconds at first, and a match can run on a server. In 4.3.0 every mode takes up to twelve players on a pitch, a pitch plays any mode, and both sides throw to go after one count of 3, 2, 1. The last four entries take out memory and work, and none moves a golden hash.'
    date: '2026-12-27'
    source: https://github.com/jthingelstad/kubb-engine/blob/v4.3.4/CHANGELOG.md
  - file: native-4.3.4.md
    bundle: version-4-3
    title: 'The physics in C'
    caption: 'The engine’s document on its C, whole. The world’s step is written in Lua, and a tool reads it and writes the same arithmetic in the same order in C, so a change to the physics is made once, in the Lua. A client that builds the C gets the same throws in about a tenth of the time, and one that does not runs the Lua. On the web it is one WebAssembly module, Lua 5.4 with the C in it, which a browser, Node and a Cloudflare Worker all take. Two tables time whole games on an M4 Mac on December 27: the physics of a game of Kubb between two pros goes from 2.28 seconds to 0.15, and as WebAssembly from 3.7 to 0.16.'
    date: '2026-12-27'
    source: https://github.com/jthingelstad/kubb-engine/blob/v4.3.4/docs/NATIVE.md
  - file: physics-in-c-web.png
    bundle: version-4-3
    title: 'On the web, 12 to 23 times faster'
    caption: 'A chart from Jamie’s post of December 28, 2026, headed “Kubb physics on the web, now 12 to 23 times faster.” Four pairs of bars give the seconds of computing for all the physics in one whole game, in Lua and then in C on a new runtime: Kubb 99 with eight players, 6.7 to 0.57; with four players, 4.4 to 0.27; Kubb between two pros, 3.7 to 0.16; and Kubb on the beach, 1.7 to 0.08. The foot says it is the Kubb Engine as WebAssembly on an M4 Mac on December 27, whole games between computer players, and that every throw lands the same in both.'
    date: '2026-12-28'
    source: https://www.thingelstad.com/2026/12/28/optimizing-throwing-woods-kubb-engine.html
  - file: physics-in-c-whole-game.png
    bundle: version-4-3
    title: 'A whole game, 14 times faster'
    caption: 'A chart from the same post, headed “A whole game of kubb, now computed 14 times faster.” Three bars give the seconds of computing for one game of Beach Kubb between two computer players, with the physics, their thinking, scoring and saves: 1.99 with everything in Lua, 0.19 with the physics in C and a new web runtime, and 0.14 after the tuning in the Lua and around the C. The foot names Kubb Engine 4.1.7, 4.1.8 and 4.3.4 in Node on an M4 Mac on December 27, and the median of 3 to 5 runs.'
    date: '2026-12-28'
    source: https://www.thingelstad.com/2026/12/28/optimizing-throwing-woods-kubb-engine.html
  - file: physics-in-c-memory.png
    bundle: version-4-3
    title: 'Less memory too'
    caption: 'A chart from the same post, headed “The Kubb Engine uses less memory too.” Three pairs of bars give memory in MiB before and after tuning the first version with C physics, from 4.1.8 to 4.3.4: the whole web engine after a game of Kubb 99 with eight bots, 24.8 to 18.0; what is set aside for the C physics, 6.4 to 1.8; and Lua’s memory at startup, 4.5 to 2.5. The foot says the three measures overlap, so they do not add up.'
    date: '2026-12-28'
    source: https://www.thingelstad.com/2026/12/28/optimizing-throwing-woods-kubb-engine.html
  - file: whats-new-december-27.png
    bundle: version-4-3
    title: 'December 27, on What’s new'
    caption: 'Eight entries on What’s new at throwingwood.com, from Web 4.0.30 down to Engine 4.1.8, captured on December 29, 2026. Engine 4.1.8 says how batons and kubbs fly is now worked out in C, and Web 4.0.26 that the game works out each throw much faster. Web 4.0.27 gives a signed-in player a Backyard, a pitch with their name on it, with “Hide my Backyard” in Settings. Web 4.0.28 says games with other people now run on the pitch itself, not on one player’s phone. Web 4.0.30 says a pitch plays every kind of kubb, Baseball Kubb and Power Kubb take teams of up to six a side, and King Race and Kubb 99 take up to twelve players.'
    date: '2026-12-29'
    source: https://throwingwood.com/changelog/#web-4.0.30
---

The Kubb Engine is Kubb: Throwing Wood with the screen taken away. It is pure Lua: the rules of a match, the physics of batons, kubbs and the king, the throw, the computer thrower, and the writer that saves every match in [Planet Kubb Notation](/things/planet-kubb-score/). It draws nothing, reads no buttons and touches no network or file. A game brings those, and asks the engine everything else through one call.

It began on November 13, 2026, as the core of [the Playdate game](/things/kubb-throwing-wood/), and on November 17 it came out of it, history and all, along with the session and the room from [the game on the web](/things/kubb-throwing-wood-web/). The session holds a practice pitch or a match; the room holds a shared pitch and who may act in it. Three games run it now: the Playdate game, which takes the core, and the web game and [the iPhone game](/things/kubb-throwing-wood-iphone/), which take all of it.

Each release is a tag, and a tag is never moved. A game copies a tagged release byte for byte and never edits its copy; [a manifest](#artifact-engine-0.7.1.json) gives a sha256 for every file, and each game’s tests fail when its copy does not match. A version number says something exact. [The rules](#artifact-versioning.md) make a patch a change that leaves every result the same, a minor version anything that could change where a baton lands, and a major version a change to what a game stores or sends. Two players may share a match only when their engines agree on the first two numbers. Since December 8 [those two numbers are the release](#artifact-versioning-3.0.3.md) of the app that carries the engine, so 1.13 was followed by 2.1.0.

That matters because a phone and a browser have to agree on every throw, to the last bit. The physics calls sine, cosine and square root thousands of times a throw, and a difference in the last digit of one grows into a different landing within a few throws. So [the reference](#artifact-determinism.md) is one platform: Lua 5.4 compiled to WebAssembly, whose math is musl’s, the same bytes in every browser. [Golden matches](#artifact-golden-hashes.json), twelve of them at first and 35 by version 4.1.0, keep a hash of the match after every throw, and every release is played against them. The iPhone game builds musl’s math into its own Lua and matches the web hash for hash. The Playdate’s 32-bit floats never agree with either, so it plays alone.

The computer’s throwing is tuned against real play. Jamie, on November 15: “in a tournament I would have hit all five down with one baton” ([the engine’s notes](https://github.com/jthingelstad/kubb-engine/blob/main/docs/notes/real-games.md)). The 150 games recorded in Planet Kubb Notation were all played at tournaments, many of them late in a bracket. A tool reads those game files and 150 matches the computer plays against itself, and counts both the same way.

The [first count](/things/kubb-throwing-wood/#artifact-real-games-before.txt), on November 16, showed where the game and the tournaments parted. With a field kubb standing, tournament players took two or more with one baton 26 times in 100; the computer 7, and its games ran 22 turns to their 9. It had drilled every kubb at the same mark. It now drills each into the clear spot beside the last and aims its batons down the line, and in [the count after](/things/kubb-throwing-wood/#artifact-real-games-after.txt) it takes two or more 22 times in 100.

That evening three checks were built: a fuzzer that holds thousands of random throws to rules any physics has to keep, a second engine, [MuJoCo](https://mujoco.org/), run beside the game’s own on 1,063 small cases, and throws from public Kubb videos measured frame by frame. [The three agreed](/things/kubb-throwing-wood/#artifacts-three-checks): pieces slid too far once they landed or were struck, and MuJoCo showed why, friction missing from part of each impact. The fixes went in that night, each measured by all three first.

On November 17 the computer got three levels. The tournament games are the mark for pro (Jamie: “there is no professional kubb. So that is essentially the best kubb there is,” in [the same notes](https://github.com/jthingelstad/kubb-engine/blob/main/docs/notes/real-games.md)), and club and beginner sit below them. [In the count](#artifact-levels.png), pro misses a field kubb about as often as tournament players and fells a base kubb from 8 meters as often.

Testers’ reports changed the throw as well. Version 0.8.0 came from one: two batons at a field kubb a step away, and it stayed standing. Jamie, that day: “Real player when hitting a field Kubb that close will hit it low and hard in an attempt to roll the Kubb into other field kubbs” and “players miss when they attempt to overpower those throws” ([the pull request](https://github.com/jthingelstad/kubb-engine/pull/14)). A close throw became low and firm, and since 3.1.0, on December 14, it is [a low, hard drive](#artifact-close-drive-3.1.0.md). By 0.9.0, on November 20, a game [against the tournament games](#artifact-real-games-0.9.0.png) ran 15.6 turns to their 8.9, and batons at field kubbs missed 25.1 percent of the time against their 24.7.

Jamie, introducing the game on November 25: “I am serious about Kubb, and Throwing Wood is also serious about Kubb.” ([his post](https://www.thingelstad.com/2026/11/25/introducing-kubb-throwing-wood.html)).

Version 1.0.0, on November 22, is its first major version ([the pull request](https://github.com/jthingelstad/kubb-engine/pull/54)). Two days later 1.1.0 gave the engine a second job, [record mode](#artifact-record-mode-1.1.0.md): a scorer at a real game says what was seen, throw by throw, and the engine keeps the game’s state under the U.S. Championship rules and writes it as Planet Kubb Notation 2. From 1.5.0, on November 28, every copy of the engine in an online match checks each move it is sent, and [Security and trust](#artifact-security-1.7.0.md) sets out what it checks and what it cannot.

The ground was tried three ways. At the end of November each pitch got ground of its own, and on Beach a landing moved the loose sand and the craters stayed. Version 1.10.0, on December 1, took the wear back out ([the pull request](https://github.com/jthingelstad/kubb-engine/pull/117)), and 1.11.0, the next day, made every pitch flat ([the pull request](https://github.com/jthingelstad/kubb-engine/pull/119)). Two studies had measured the slopes and bumps each pitch was given, and at their size they moved a drilled kubb no more than a change of 0.1 percent in the speed of the throw does. What sets one pitch apart from another is now how its ground treats the wood: sand stops it, foam damps it, packed snow lets it slide and grass grips.

From version 1.13.5, on December 4, the engine holds the wood itself. Each kubb, king and baton is one closed 3D mesh with its paint ([the pull request](https://github.com/jthingelstad/kubb-engine/pull/131)), and the engine’s page [draws those models](#artifact-pieces-3d.png), to be turned with a drag. Since 3.2.0, on December 17, the games and the engine share [one set of rounded pieces](#artifact-pieces-3.2.0.md): a kubb of 400 grams, a baton of 250 and a king of 1,200.

Version 4.0.0, on the evening of December 21, opened the engine to game modes: another game played on Kubb’s pitch, throw and physics ([the pull request](https://github.com/jthingelstad/kubb-engine/pull/180)). [A mode](#artifact-modes-4.0.3.md) lives in one folder outside the core. In [a race](#artifact-races-4.1.3.md) every player has a lane that is a whole session, and the lanes’ actions give one hash in any order. Two days later, in 4.1.0, the computer began to time its throw on the hand a person throws with ([the pull request](https://github.com/jthingelstad/kubb-engine/pull/220)), which moved 32 of 35 golden games and four winners.

On December 27 the physics moved to C. In 4.1.8 a tool writes the Lua’s arithmetic out as C, so a throw takes about a tenth of the time and lands to the same last bit ([the pull request](https://github.com/jthingelstad/kubb-engine/pull/236), [the document](#artifact-native-4.3.4.md)). On the web, whole games ran [12 to 23 times faster](#artifact-physics-in-c-web.png). The same day 4.2.0 let a match run on a server, and 4.3.0 put up to twelve players on a pitch in any mode. Jamie [wrote about the work](https://www.thingelstad.com/2026/12/28/optimizing-throwing-woods-kubb-engine.html) the next day.

Every release is in [the history](#history) below, and its files are kept with [the artifacts](#artifacts), release by release. The engine has a page of its own on the game’s site: [The Kubb Engine](https://throwingwood.com/engine/) sets out for a reader how its throws are checked, against score sheets, video of real play and a second physics simulator.
