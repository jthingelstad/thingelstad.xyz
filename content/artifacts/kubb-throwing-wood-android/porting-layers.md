# Porting and testing

The source of truth for the interface is the iPhone app at 3.2.0. Compare the
current Swift views and their review images, especially HomeShell, MatchLook,
BoardView, ThrowHud, TimedThrow and TrayView. Some older review pictures still
show retired controls. The web defines the [socket protocol](https://github.com/jthingelstad/kubb.thingelstad.xyz/blob/main/backend/pitch-server/PROTOCOL.md)
and [HTTPS contracts](https://github.com/jthingelstad/kubb.thingelstad.xyz/blob/main/backend/api/API.md).

## Layers

* **engine** embeds Lua 5.4.5 and renamed musl 1.2.5 math in an NDK shared
  library, without FP contraction. Kotlin calls the session JSON API through
  JNI. Snapshot strings and action hashes belong to the engine. Only v3.2.0
  is carried, following the 3.2 cutoff on web and Apple.
* **renderer** projects engine poses onto an Android Canvas. A Choreographer
  callback drives sliced simulation, flight playback and the throw. A touch
  timestamp determines the swing. The frame rate never determines its result.
  The three taps follow the Apple power fixture. The animation controller
  shares a single engine with match, practice, watch and replay.
* **pitch** uses OkHttp for HTTPS and revision 3 sockets. The Lua reducers own
  lobby rules. Credentials, reconnect keys and pending reveals are encrypted
  using Android Keystore. The client checks transferred match hashes.
* **app** uses Compose and an AndroidView for play, a lifecycle ViewModel,
  coroutines and observable state. Preferences live in DataStore. Backyard
  checkpoints and pending results use private atomic files. Android 10 is
  the minimum. The two native targets are arm64-v8a and x86_64.
