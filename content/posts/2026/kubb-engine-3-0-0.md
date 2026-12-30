---
date: 2026-12-10
kind: milestone
title: 'Kubb Engine 3.0.0'
summary: 'A pitch’s scene, who can join and name are set once, when the pitch is made. Every throw lands as before.'
source: https://github.com/jthingelstad/kubb-engine/pull/148
things:
  - kubb-engine
artifacts:
  - file: kubb-engine/versioning-3.0.3.md
    title: 'The version rules, at 3.0.3'
    caption: 'The rules as they stood at 3.0.3. A new section, Versions follow the release, says the engine’s major and minor version are the app release that carries it, that app 2.0.0 carries engine 1.13.10 and so there is no engine 2.0, and that engines overlap again in a client while older apps are in the App Store. The release notes have moved to a changelog of their own.'
    date: '2026-12-10'
    source: https://github.com/jthingelstad/kubb-engine/blob/v3.0.3/docs/VERSIONING.md
  - file: kubb-engine/badges-3.0.3.md
    title: The badge rules
    caption: 'The 21 badges the engine counts, in four families, Throws, Matches, Together, and Rhythm and range, each with the count that Beginner, Club and Pro take and where that count came from. A bot’s seat earns nothing, a match on one device earns Throws and Matches only, and a season starts on the first Monday of a month. The notes carry lines of Jamie’s and a list of estimates left for him to review.'
    date: '2026-12-10'
    source: https://github.com/jthingelstad/kubb-engine/blob/v3.0.3/docs/BADGES.md
  - file: kubb-engine/golden-hashes-3.0.3.json
    title: 'The golden matches, at 3.0.3'
    caption: 'Thirty-two matches and the hash of each after every one of their 1,245 actions, recorded at 3.0.0. The two Kid matches, m18 and m19, left with Kid mode in 2.1.1. The 32 that remain play as they did at 1.13.0, and their hashes moved only because a match carries its engine’s major and minor version.'
    date: '2026-12-10'
    source: https://github.com/jthingelstad/kubb-engine/blob/v3.0.3/tests/golden/hashes.json
  - file: kubb-engine/engine-3.0.3.json
    title: The manifest of 3.0.3
    caption: 'The engine’s name and version, where its core, session and pitch were taken from, a sha256 for each of its 89 Lua files, and one for the whole engine as a single bundle.'
    date: '2026-12-10'
    source: https://github.com/jthingelstad/kubb-engine/blob/v3.0.3/engine.json
  - file: kubb-engine/look-2026-12-11.json
    title: The look the site serves
    caption: 'The document at play.throwingwood.com/look.json on December 11, 2026: the colours of the nine scenes and the five kubb sets, as integers, with the pieces’ paint and a hash. Since engine 1.13.12 a host serves it and a client lays it over the look it was built with, and a look that fails the engine’s check is refused whole.'
    date: '2026-12-11'
    source: https://play.throwingwood.com/look.json
bundles:
  - kubb-engine/version-3
---

A game’s options stay the host’s. Three patches follow the same day: 3.0.1 checks a name a signed-in player types, 3.0.2 checks a tag, and 3.0.3 names a bot by its level. The golden matches number 32, without the two for Kid mode, which 2.1.1 took out.
