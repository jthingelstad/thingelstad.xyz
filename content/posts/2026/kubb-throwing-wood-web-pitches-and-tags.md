---
date: 2026-12-10
kind: milestone
title: 'Pitches that last, tags and typed names on the web'
summary: 'From version 1.74.0 a pitch is made once, with its scene, who can find it and an optional PIN, and it lasts.'
source: https://throwingwood.com/changelog/
things:
  - kubb-throwing-wood-web
artifacts:
  - file: kubb-throwing-wood-web/make-a-pitch.png
    title: 'Making a pitch, once'
    caption: 'The lower half of the card that makes a pitch, from the pull request for version 1.74.0, with Camping picked: the three Unreal scenes, the name Starry Glade with SHUFFLE, Who can find it set to Open, nearby, a place kept to about 1 km, and an optional PIN of four numbers, here 2468 on a test pitch.'
    date: '2026-12-10'
    source: https://github.com/jthingelstad/kubb.thingelstad.xyz/pull/370
  - file: kubb-throwing-wood-web/lobby-pitch-made.png
    title: The lobby of a pitch that keeps its choices
    caption: 'The same test pitch’s lobby on a wide screen: Pick a side, with Team A and Team B empty, and on the right the game’s options, Raising, Wind and Throw to go, which the host still sets. About this pitch shows Starry Glade, Open, nearby and a hidden PIN as plain lines, with nothing to switch.'
    date: '2026-12-10'
    source: https://github.com/jthingelstad/kubb.thingelstad.xyz/pull/370
  - file: kubb-throwing-wood-web/badges-2026-12-11.json
    title: The badge list the game serves
    caption: 'The file at play.throwingwood.com/badges.json on December 11, 2026: 27 badges in five families, each with its words, its levels and where its pictures are. Twenty-one are the engine’s. Six were added on the server on December 10: Pitch maker, Pitch hopper, US Nationals 2027, First 100, First 25 makers and Tester.'
    date: '2026-12-11'
    source: https://play.throwingwood.com/badges.json
bundles:
  - kubb-throwing-wood-web/players-and-pitches
---

Its lobby shows those as settled, while the host still sets each game’s options. A signed-in player’s pitches are listed on the home, and without an account a player starts a Quick Pitch for the people sent its link.

![](make-a-pitch.png)
![](lobby-pitch-made.png)

Every player, pitch and game gets a tag, such as #K7QM3RXT, and a signed-in player may type a name. The badge list is served from the site, with six new badges the engine does not hold.

The game runs engine 3.0 beside 2.1 and 1.13, so the apps in the App Store still join.
