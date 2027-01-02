# Engines

## The games

A pitch is where people play, and any game is played on it. Its host can choose
**Play something else** in the lobby or on the finished board, and everyone there
stays on the pitch. Observers stay observers. An app without that game is asked
to update. House pitches and games
in progress have no switch. Players and watchers use the same Emotes
picker during play and at the end. Solo reactions stay on this device.

A shared game runs on the pitch server, which owns its one state: this app sends its own
throws and choices and applies what the server sends back (`Pitch.kt`, the web's
PROTOCOL.md 5c). A solo game against bots runs here alone. `PlayedPitch.kt` stands in for
that server in the desktop tests, with the real engine behind it.

## The physics in C

From 4.1.8 the engine's physics also comes in C, made from its Lua (kubb-engine
`docs/NATIVE.md`), and a throw costs about a tenth of what it did. `scripts/vendor.py`
copies it to `engine/src/main/cpp/CPhysics`; `CMakeLists.txt` builds it with Lua's own flags
and musl's maths. `Engine.kt` opens it before the engine loads, only when the engine's
`engine.json` names that very C: any other engine runs its physics in Lua. The golden
corpus plays on the C.
