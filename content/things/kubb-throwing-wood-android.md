---
title: 'Kubb: Throwing Wood for Android'
summary: 'Kubb: Throwing Wood as a native Android app, begun on December 17, 2026, as a port of the iPhone app. It runs the Kubb Engine in Lua with musl’s math built in. Its first preview, an APK to download, went out that night, and Preview 3 followed on December 19. Since that day the same project also builds the game for a desktop, which has not been released. Preview 4, on December 26, is the first of version 4.0, with three more games. It is not in Google Play.'
tagline: 'Kubb: Throwing Wood as a native Android app.'
collection: Games
status: active
url: https://github.com/jthingelstad/throwingwood-android
started: '2026-12-17'
topics:
  - play
  - agents
sources:
  - kind: github
    repository: jthingelstad/throwingwood-kotlin
    role: implementation
  - kind: website
    url: https://github.com/jthingelstad/throwingwood-android/releases
    role: distribution
  - kind: website
    url: https://throwingwood.com/changelog/
    role: reference
connections:
  - to: kubb-engine
    label: runs
    detail: The app carries Kubb Engine 3.2.0 and no older one, in Lua 5.4.5 with musl’s math in a native library, and its tests play the engine’s 32 golden matches.
    source: https://github.com/jthingelstad/throwingwood-android/blob/main/docs/PORTING.md
  - to: kubb-throwing-wood-iphone
    label: is a port of
    detail: The iPhone app at 3.2.0 is the source of truth for its interface, and its Lua and musl come from the Apple build.
    source: https://github.com/jthingelstad/throwingwood-android/blob/main/docs/PORTING.md
  - to: kubb-throwing-wood-web
    label: plays on the same pitches as
    detail: It speaks the web’s socket protocol and HTTPS contracts, and the game’s home page offers its preview.
    source: https://github.com/jthingelstad/kubb.thingelstad.xyz/pull/515
story:
  color: '#2f6b3a'
  introduction: The same throw, on one more kind of phone.
  engineering:
    - The engine layer embeds Lua 5.4.5 and musl 1.2.5’s math, renamed, in an NDK shared library with no fused multiply-adds. Kotlin calls the engine’s session through JNI.
    - The renderer projects the engine’s poses onto an Android Canvas. A touch’s timestamp determines the swing, so the frame rate never determines a throw.
    - The pitch layer uses OkHttp for HTTPS and the web’s sockets. The lobby’s rules stay in the engine’s Lua, and what a signed-in phone keeps is encrypted with the Android Keystore.
    - The app is Compose around a view for play, with preferences in DataStore. Android 10 is the minimum, and the two native targets are arm64-v8a and x86_64.
    - Preview, a private Test copy and a future Google Play app each have a package name and device data of their own.
    - Since December 19, 2026, a desktop build shares the screens and the renderer through Compose for Desktop, drawing with Skia, and builds the same Lua and musl library for macOS, Linux and Windows.
  stack:
    - Kotlin
    - Jetpack Compose
    - Android 10
    - Android NDK
    - Lua 5.4
    - musl
    - OkHttp
  source: https://github.com/jthingelstad/throwingwood-android
  sourceLabel: Read the app
  related:
    - kubb-engine
    - kubb-throwing-wood-iphone
    - kubb-throwing-wood-web
  questions:
    - How is the preview installed?
    - Does it play online with an iPhone?
    - Why does the app bring its own math library?
artifacts:
  - file: preview-1.md
    title: 'The notes of Preview 1'
    caption: 'What the first release said, as it is on GitHub: a link to an APK of 35 MB, four steps to install it on Android 10 or newer, what to try, and what the preview cannot do yet. It was tested on an Android 16 emulator, and play on a real phone still needed testing. It ends with the package name and two SHA-256 fingerprints to check a download against.'
    date: '2026-12-17'
    source: https://github.com/jthingelstad/throwingwood-android/releases/tag/v3.2.0-preview.1
  - file: porting-layers.md
    title: 'Four layers'
    caption: 'The top of the app’s porting notes as they stood on the night of December 17. The iPhone app at 3.2.0 is the source of truth for the interface, and the web defines the protocol. Then the four layers: engine, renderer, pitch and app.'
    date: '2026-12-17'
    source: https://github.com/jthingelstad/throwingwood-android/blob/4af18fb/docs/PORTING.md
  - file: tester-apks.md
    title: 'Four packages'
    caption: 'The top of the notes on tester builds, from the same night. A table gives each use a package and a signing of its own: Development, a private smoke test, the GitHub Preview and Google Play.'
    date: '2026-12-17'
    source: https://github.com/jthingelstad/throwingwood-android/blob/4af18fb/docs/PREVIEW.md
  - file: home-page-row.png
    title: 'Android, on the game’s home page'
    caption: 'A row of throwingwood.com on December 18, 2026, under “Phones, laptops and TVs play together”. Android has a 3.2 PREVIEW tag: a Backyard game or practice offline, on a 64-bit device running Android 10 or newer, with DOWNLOAD APK (35 MB) at the right and a link to how to install it.'
    date: '2026-12-18'
    source: https://throwingwood.com/
  - file: preview-3.md
    title: 'The notes of Preview 3'
    caption: 'What the third release said, as it is on GitHub. One thing is new: a pitch link that someone sends opens the app, not the browser. It installs over Preview 2 and keeps saved games. It was tested on Android 16 emulators, and play on a real phone still needed testing. It ends with build 3, the package name and two SHA-256 fingerprints to check a download against.'
    date: '2026-12-19'
    source: https://github.com/jthingelstad/throwingwood-kotlin/releases/tag/v3.2.0-preview.3
  - file: desktop-home.png
    title: 'Home, in a window on a desktop'
    caption: 'The game’s home as the desktop build draws it, from the app’s repository. The logo stands over two cards: Backyard, “Park · You vs Beginner Bot”, with a yellow PLAY, and Practice, “Throw at the King alone”. A king stands on the pitch below, and a gear is at the top right.'
    date: '2026-12-20'
    source: https://github.com/jthingelstad/throwingwood-kotlin/blob/8ad54a457218eb66ec012bcc5aa11ace95d5e372/docs/desktop/home.png
  - file: desktop-menu.png
    title: 'The Menu, with a controller'
    caption: 'The Menu over the practice pitch in the Park. A blue ring marks Settings, the row a controller has reached, between BACK TO THE PITCH and How to throw. THROW is set to Standard, the scene is the Park, and the foot reads “Throwing Wood 3.2.0 · Engine 3.2.0”. Hints at the lower left read D-pad Move, A Select and B Back.'
    date: '2026-12-19'
    source: https://github.com/jthingelstad/throwingwood-kotlin/blob/e8b15b55809c764b19c3f270cf83339bc580d47d/docs/desktop/focus.png
  - file: desktop-punishment-kubbs.png
    title: 'Two punishment kubbs, with a keyboard'
    caption: 'A Backyard match against Beginner Bot, from the far side of the pitch. A tag reads 2 PUNISHMENT KUBBS, a dotted arc comes down in a corner of the bot’s half, and CONFIRM PLACEMENT waits at the foot. The hints read Arrows Place, Tab Move, Enter Select and Esc Back.'
    date: '2026-12-20'
    source: https://github.com/jthingelstad/throwingwood-kotlin/blob/82ac4cfaf0fe255165fc122023634d15109c8324/docs/desktop/penalty.png
  - file: preview-4.md
    title: 'The notes of Preview 4'
    caption: 'What the fourth release said, as it is on GitHub. It is the first preview of 4.0 and installs over Preview 3, though a match left unfinished there cannot be continued. Four things are new: Baseball Kubb, Power Kubb and Speed Kubb, opened by finishing a game of Kubb; Kubb 99, for one to eight people on a pitch; a hand that swings the baton, with a guided first throw; and seven languages. It was tested on Android 16 emulators, and play on a real phone still needed testing. It ends with build 5, the package name and two SHA-256 fingerprints to check a download against.'
    date: '2026-12-26'
    source: https://github.com/jthingelstad/throwingwood-kotlin/releases/tag/v4.0.0-preview.4
---

Kubb: Throwing Wood for Android is the game Jamie began on the Playdate, on an Android phone or tablet. It is a native app written in Kotlin, and as in [the iPhone app](/things/kubb-throwing-wood-iphone/) the game inside it is [the Kubb Engine](/things/kubb-engine/), carried as its release is.

Its repository was made at seven in the morning on December 17, 2026, with a plan, the rules, a license and an ignore file. By six that evening the first build was merged ([the pull request](https://github.com/jthingelstad/throwingwood-android/pull/2)): practice, the Backyard, saves and replays, online pitches, accounts, profiles, chips, badges and emotes. An hour earlier the game’s services had learned to take Android players ([the pull request](https://github.com/jthingelstad/kubb.thingelstad.xyz/pull/509)).

[Four layers](/artifacts/kubb-throwing-wood-android/porting-layers.md/) make it up. The engine layer embeds Lua 5.4.5 and musl’s math in a native library, and it carries engine 3.2.0 alone, following the cutoff the web and the Apple apps made the same day. The renderer draws the engine’s poses on an Android Canvas, and a touch’s timestamp sets the swing, so the frame rate never decides a throw. Its tests compare the Apple math probe and play all 32 golden matches, 1,150 actions.

That night [the first preview](/artifacts/kubb-throwing-wood-android/preview-1.md/) went out as a release on GitHub: version 3.2.0, build 1, an APK of 35 MB for a 64-bit device on Android 10 or newer. [It installs beside the others](/artifacts/kubb-throwing-wood-android/tester-apks.md/), since Preview, a private Test copy and a future Google Play app each keep data of their own. The notes say it had been tested on an Android 16 emulator and that play on a real phone still needed testing. An hour later [throwingwood.com offered it](/artifacts/kubb-throwing-wood-android/home-page-row.png/) ([the pull request](https://github.com/jthingelstad/kubb.thingelstad.xyz/pull/515)). It is not in Google Play.

Two more previews followed. [Preview 2](https://github.com/jthingelstad/throwingwood-kotlin/releases/tag/v3.2.0-preview.2), on December 18, shows a match’s chips and badges on its end card at once, lets an Android host play with guests on the web and on an iPhone, and sends a report when the game hits an error. [Preview 3](/artifacts/kubb-throwing-wood-android/preview-3.md/), a day later, opens a pitch link in the app and not the browser.

On the evening of December 19 the project gained a build for a desktop ([the pull request](https://github.com/jthingelstad/throwingwood-kotlin/pull/18)). [The home](/artifacts/kubb-throwing-wood-android/desktop-home.png/), practice and the Backyard play offline in a window on a Mac or on Linux. The phone and the desktop share one renderer and build the engine’s library from the same sources, and both pass the same 32 matches. Windows followed the next morning, with the same hashes as the web ([the pull request](https://github.com/jthingelstad/throwingwood-kotlin/pull/25)). It is played with a mouse, [a keyboard](/artifacts/kubb-throwing-wood-android/desktop-punishment-kubbs.png/) or [a controller](/artifacts/kubb-throwing-wood-android/desktop-menu.png/). None of it has been released.

[Preview 4](/artifacts/kubb-throwing-wood-android/preview-4.md/), on December 26, is the first preview of version 4.0. It has Baseball Kubb, Power Kubb and Speed Kubb beside Kubb, Kubb 99 for one to eight people on a pitch, the hand that swings the baton, and seven languages. It is version 4.0.0, build 5, an APK of 39.9 MB that installs over Preview 3, and its notes still ask for play on a real phone.

By December 29 the app was on 4.3.5 ([the post](/posts/kubb-throwing-wood-android-4-3/)). The engine’s physics runs in C, any game is played on any pitch by up to twelve people, and a shared game runs on the pitch server. Preview 5 was built from it and had not been published by January 2, 2027.
