# 4.3.5: every throw reaches the pitch, and the app keeps going when a save fails

Fixes from two rounds of Codex testing of 4.3.4 on Steam and Android, on engine 4.3.5.

**Throws on a pitch**
- A throw the pitch refused or dropped for its rate goes again, also when the player leaves.
- A throw still counts when a menu opens, the game is left, or the whole match is asked for before it is worked out.
- Somebody coming to watch no longer takes the swing out of the player's hand.
- Back from a replay with no connection, the whole match is asked for.
- The next round of the throw to go waits for its own count.
- A player here on another device, or taken off the pitch, does not join again by itself.

**The app**
- A choice that cannot be saved no longer closes the app, and damaged desktop preferences no longer stop it from starting.
- The stick works at once when the Android window is in front again.
- A paused replay on the desktop draws only when something moves.

Engine 4.3.5 moves no golden hash, so 4.3.4 and 4.3.5 share a pitch.

The same faults elsewhere: web jthingelstad/throwingwood-web#1040, jthingelstad/throwingwood-web#1041 and jthingelstad/throwingwood-web#1042, engine jthingelstad/kubb-engine#247, Apple jthingelstad/throwingwood-apple#575.
