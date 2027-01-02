---
date: 2026-12-29
kind: development
title: 'Android takes 4.3, and Preview 5 is built'
summary: 'The Android app moves to 4.3.5: the physics in C, any game on any pitch for up to twelve people, and shared games run by the pitch server. Preview 5 is built from it and not yet published.'
source: https://github.com/jthingelstad/throwingwood-kotlin/pull/178
things:
  - kubb-throwing-wood-android
  - kubb-engine
artifacts:
  - file: kubb-throwing-wood-android/every-mode-on-a-pitch.md
    title: 'Every mode on a pitch, on engine 4.3.4'
    caption: 'The notes of the pull request that brought Android and the desktop up to the web and the iPhone app, merged on December 28, 2026. What a player gets: any mode on any pitch for up to 12 people, one lobby, the throw to go on a count of 3, 2, 1, and a Backyard friends can join. Underneath: engine 4.3.4 with its physics in C, and a pitch server that runs the game. It lists four faults found by playing, the four tests removed, and what was not checked: a race thrown to its end by three people, and the Windows and Linux windows by hand.'
    date: '2026-12-28'
    source: https://github.com/jthingelstad/throwingwood-kotlin/pull/178
  - file: kubb-throwing-wood-android/engines-4.3.5.md
    title: 'A shared game on the server, and the physics in C'
    caption: 'Three paragraphs cut from the project’s document on engines, as it stood at 4.3.5. A pitch is where people play, and its host can choose Play something else while everyone stays. A shared game runs on the pitch server, which owns its one state, and a solo game against bots runs in the app alone. From 4.1.8 the physics also comes in C, a throw costs about a tenth of what it did, and any engine but the one the app was built with runs its physics in Lua.'
    date: '2026-12-29'
    source: https://github.com/jthingelstad/throwingwood-kotlin/blob/bc3fc738/docs/ENGINES.md
  - file: kubb-throwing-wood-android/fixes-4.3.5.md
    title: 'The fixes in 4.3.5'
    caption: 'The notes of the pull request for 4.3.5, merged on the evening of December 29, 2026: fixes from two rounds of Codex testing of 4.3.4 on Steam and Android. Six are about throws on a pitch, such as a refused throw going again and a watcher no longer taking the swing out of a player’s hand. Three are about the app, such as a choice that cannot be saved no longer closing it. Engine 4.3.5 moves no golden hash, so 4.3.4 and 4.3.5 share a pitch.'
    date: '2026-12-29'
    source: https://github.com/jthingelstad/throwingwood-kotlin/pull/188
---

In three days the Android app took the steps the web and the iPhone app had taken. On December 27 the engine’s physics began to run in C on Android and the desktop ([the pull request](https://github.com/jthingelstad/throwingwood-kotlin/pull/176)), the change [the engine](/posts/kubb-engine-physics-in-c/) made that day. The golden games pass on the C, and any other engine still runs its Lua.

On December 28 it moved to engine 4.3.4 ([the notes](/artifacts/kubb-throwing-wood-android/every-mode-on-a-pitch.md/)). Any game is played on any pitch, by up to twelve people, and the host picks the next game while everyone stays. The throw to go starts on a count of 3, 2, 1 for both sides at once. A shared game [runs on the pitch server](/artifacts/kubb-throwing-wood-android/engines-4.3.5.md/), as [the web’s does](/posts/kubb-throwing-wood-web-pitch-server-plays/): the app sends its own throws and takes what the server says. Every mode was played by hand on an emulator beside a browser. A race thrown to its end by three people was not checked.

That night the build number went to 6 for Preview 5 ([the pull request](https://github.com/jthingelstad/throwingwood-kotlin/pull/180)). A day later came [4.3.5](/artifacts/kubb-throwing-wood-android/fixes-4.3.5.md/), with fixes from two rounds of testing on Steam and Android, the same faults [the iPhone app](/posts/kubb-throwing-wood-iphone-4-3-5/) fixed in its 4.3.5.

Preview 5 had not been published by January 2, 2027. The download on throwingwood.com was still [Preview 4](/posts/kubb-throwing-wood-android-preview-4/).
