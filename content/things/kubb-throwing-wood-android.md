---
title: 'Kubb: Throwing Wood for Android'
summary: 'Kubb: Throwing Wood as a native Android app, begun on December 17, 2026, as a port of the iPhone app. It runs Kubb Engine 3.2.0 in Lua with musl’s math built in. Its first preview, an APK to download, went out that night. It is not in Google Play.'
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
    repository: jthingelstad/throwingwood-android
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
---

Kubb: Throwing Wood for Android is the game Jamie began on the Playdate, on an Android phone or tablet. It is a native app written in Kotlin, and as in [the iPhone app](/things/kubb-throwing-wood-iphone/) the game inside it is [the Kubb Engine](/things/kubb-engine/), carried as its release is.

Its repository was made at seven in the morning on December 17, 2026, with a plan, the rules, a license and an ignore file. By six that evening the first build was merged ([the pull request](https://github.com/jthingelstad/throwingwood-android/pull/2)): practice, the Backyard, saves and replays, online pitches, accounts, profiles, chips, badges and emotes. An hour earlier the game’s services had learned to take Android players ([the pull request](https://github.com/jthingelstad/kubb.thingelstad.xyz/pull/509)).

[Four layers](#artifact-porting-layers.md) make it up. The engine layer embeds Lua 5.4.5 and musl’s math in a native library, and it carries engine 3.2.0 alone, following the cutoff the web and the Apple apps made the same day. The renderer draws the engine’s poses on an Android Canvas, and a touch’s timestamp sets the swing, so the frame rate never decides a throw. Its tests compare the Apple math probe and play all 32 golden matches, 1,150 actions.

That night [the first preview](#artifact-preview-1.md) went out as a release on GitHub: version 3.2.0, build 1, an APK of 35 MB for a 64-bit device on Android 10 or newer. [It installs beside the others](#artifact-tester-apks.md), since Preview, a private Test copy and a future Google Play app each keep data of their own. The notes say it had been tested on an Android 16 emulator and that play on a real phone still needed testing. An hour later [throwingwood.com offered it](#artifact-home-page-row.png) ([the pull request](https://github.com/jthingelstad/kubb.thingelstad.xyz/pull/515)). It is not in Google Play.
