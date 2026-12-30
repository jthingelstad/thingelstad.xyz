---
title: 'Kubb: Pitchside'
summary: 'An iPhone scorekeeper for real games of Kubb. A scorer at the edge of the pitch taps the kubbs that fell, and the app keeps the game throw by throw in Planet Kubb Notation, with a score sheet and stats at the end. Jamie began it on November 24, 2026, and version 1.0.0 reached the App Store on November 29. Version 1.1.0, sent to testers on December 13, also lists a player’s games from Kubb: Throwing Wood.'
tagline: 'An iPhone scorekeeper for real games of Kubb.'
collection: Games
status: active
url: https://apps.apple.com/us/app/kubb-pitchside/id6838913656
started: '2026-11-24'
topics:
  - play
  - agents
sources:
  - kind: github
    repository: jthingelstad/pitchside
    role: implementation
  - kind: website
    url: https://apps.apple.com/us/app/kubb-pitchside/id6838913656
    role: distribution
  - kind: website
    url: https://throwingwood.com/pitchside/
    role: reference
  - kind: website
    url: https://throwingwood.com/changelog/
    role: reference
connections:
  - to: kubb-engine
    label: keeps score with
    detail: The app carries a tagged release of the Kubb Engine byte for byte and keeps each game in its record mode, which was built for it in engine 1.1.0.
    source: https://github.com/jthingelstad/kubb-engine/blob/v1.1.0/docs/RECORD.md
  - to: planet-kubb-score
    label: writes its games in
    detail: Every game is a plain-text Planet Kubb Notation file, and the app opens with 14 real games from the Planet Kubb archive, played from 2011 to 2015, to read.
    source: https://github.com/jthingelstad/pitchside
  - to: kubb-throwing-wood-iphone
    label: opens the score sheets of
    detail: A finished match in Throwing Wood shares its score sheet with Pitchside, which steps through it turn by turn, shows its stats and prints it.
    source: https://throwingwood.com/changelog/
story:
  color: '#224f3c'
  introduction: The score of a real game, kept at the edge of the pitch.
  engineering:
    - A SwiftUI app for iOS 26, with its model in a Swift package, PitchsideKit, beside it.
    - The game’s state is kept by the Kubb Engine’s record mode, in Lua 5.4.5 with musl’s math, from a tagged release that is carried byte for byte and checked by sha256.
    - A game is its setup and a list of events. A correction to an old throw plays the list again, and the app shows what changes in later turns before it is kept.
    - Each game is a plain-text Planet Kubb Notation file, read back with the notation’s own reader, and a score sheet is a US Letter PDF.
    - 'Version 1.1.0 moved from engine 1.5.0 to 3.0.5, and the files record mode is tested against came out byte for byte the same. Its sign-in to Throwing Wood is optional and only reads: it fetches the account’s list of games and a game’s score sheet.'
    - Games stay on the phone. A finished game’s file is also saved in the scorer’s own iCloud Drive, and no game, name or score is sent to Pitchside’s maker. It sends anonymous counts of the screens and buttons used.
  stack:
    - Swift
    - SwiftUI
    - iOS 26
    - Lua 5.4
    - musl
  source: https://github.com/jthingelstad/pitchside
  sourceLabel: Read the app
  related:
    - kubb-engine
    - planet-kubb-score
    - kubb-throwing-wood-iphone
    - planet-kubb
  questions:
    - How does a scorer fix a throw from three turns ago?
    - What comes out of a finished game?
    - Can it open a match from Throwing Wood?
artifacts:
  - file: landscape-turn-history.png
    title: Scoring, with the phone on its side
    caption: 'The scorekeeper, from the pictures the app’s repository keeps of its builds, with a game made up for it. The pitch is at the left, Birch Batons with 6 up and Wobbly Towers with 4 up, one field kubb ticked. At the right an earlier turn is open above Turn 5, Ole, Baton 1 of 6, “Inkast complete”, and the buttons Undo and 1 down.'
    date: '2026-11-26'
    source: https://github.com/jthingelstad/pitchside/blob/main/docs/design/build-shots/Landscape-turn-history.png
  - file: play-by-play.png
    title: Play by play
    caption: 'Turn 2 of a game made up for the picture, Full House to throw: the whole pitch, 5 base and 2 field kubbs for A and 2 base for B, a cross where a field kubb fell, and under it “Baton 1”, “Cy · 1 field down”, Previous, Details and Next.'
    date: '2026-11-26'
    source: https://github.com/jthingelstad/pitchside/blob/main/docs/design/build-shots/Play-by-play.png
  - file: printable-score-sheet.png
    title: The score sheet, as a PDF
    caption: 'The preview of a six-page PDF for a match from Throwing Wood on the Playdate, Six Pack against Full House, with made-up players: twelve turns in notation, At a glance, a turn note, then a team comparison and player stats, such as 15 of 36 batons hit against 21 of 33.'
    date: '2026-11-26'
    source: https://github.com/jthingelstad/pitchside/blob/main/docs/design/build-shots/Printable-score-sheet.png
  - file: throwing-wood-games.png
    title: 'Games from Throwing Wood'
    caption: 'The Throwing Wood section in version 1.1.0, with an account and games made up for the picture. Wren, #K7QM3RXT, won at Lantern Hollow, lost to a Pro Bot in the Backyard and watched a game at Birch Court. A game over a year old is listed without its score sheet.'
    date: '2026-12-12'
    source: https://github.com/jthingelstad/pitchside/blob/1f8b5b0/docs/design/build-shots/ThrowingWood-games.png
  - file: throwing-wood-signed-out.png
    title: 'Before signing in'
    caption: 'The same section signed out, under the heading Your Throwing Wood games. It says the games never count in Stats or a player’s totals.'
    date: '2026-12-12'
    source: https://github.com/jthingelstad/pitchside/blob/1f8b5b0/docs/design/build-shots/ThrowingWood-signed-out.png
---

Kubb: Pitchside is an iPhone app for keeping score of a real game of [Kubb](/things/planet-kubb/), the kind played on grass with wood. The scorer stands at the edge of the pitch and [taps the kubbs that fell](/artifacts/kubb-pitchside/landscape-turn-history.png/), records a miss, or marks where a throw landed. The app knows whose turn it is, how many batons are left and when the inkast is done, and an old turn can be opened to change a throw.

It is the companion to [Kubb: Throwing Wood](/things/kubb-throwing-wood-iphone/), and the two share what is underneath. The game’s state is kept by [the Kubb Engine](/things/kubb-engine/), whose [record mode](/artifacts/kubb-engine/record-mode-1.1.0.md/) was built for this app, and every game is written as [Planet Kubb Notation 2](/artifacts/planet-kubb-score/notation-2.md/), the system Jamie began on Planet Kubb in 2012. A finished game gives a plain-text notation file, [a printable score sheet](/artifacts/kubb-pitchside/printable-score-sheet.png/) and stats for each team and player, and [Play by play](/artifacts/kubb-pitchside/play-by-play.png/) steps through the pitch one throw at a time. It opens with 14 real games from the Planet Kubb archive, played from 2011 to 2015, each with its event, date, teams and scorer.

The repository began on November 24, 2026, the day the engine’s record mode was released. Version 1.0.0 went to App Review on November 26 and reached [the App Store](https://apps.apple.com/us/app/kubb-pitchside/id6838913656) on November 29 as build 73, on engine 1.1.0 ([What’s new](https://throwingwood.com/changelog/)). Its pages are on the game’s site, at [throwingwood.com/pitchside/](https://throwingwood.com/pitchside/), where since November 29 a browser can also read the stats of a notation file. A match played in Throwing Wood can be opened in Pitchside, from the iPhone game’s score sheet since its version 1.4.0, or from a saved file.

Version 1.1.0 was built on December 12, on engine 3.0.5, and went to testers the next morning as build 98 ([the pull request](https://github.com/jthingelstad/pitchside/pull/37)). A scorer who also plays Throwing Wood can sign in with that account, and [every game of the account](/artifacts/kubb-pitchside/throwing-wood-games.png/) is listed with its pitch, who played and who won. A tap opens its score sheet, its stats and its play by play, to read only ([the pull request](https://github.com/jthingelstad/pitchside/pull/36)). Those games stay in [a section of their own](/artifacts/kubb-pitchside/throwing-wood-signed-out.png/) and never count in a player’s totals. The App Store still has 1.0.0.

Games are kept on the phone, and a finished game’s file is also in the scorer’s own iCloud Drive. [Its README](https://github.com/jthingelstad/pitchside) says it plainly: “No game, name or score is sent to us: only anonymous counts of the screens and buttons used.”
