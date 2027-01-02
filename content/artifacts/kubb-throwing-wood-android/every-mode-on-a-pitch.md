# Play every mode on a pitch, on engine 4.3.4

Brings Android and the desktop up to the web (4.0.37) and the iPhone app (throwingwood-apple#559).

**What a player gets**
- Any mode on any pitch, up to 12 people. The host picks the next game and nobody leaves.
- One lobby for every mode, with the web's plain words (Join, Add, no caption).
- The throw to go starts on a 3, 2, 1 count for both sides at once.
- Kubb 99 shows kubbs as they land. King Race has a lane for each player.
- Your Backyard is a pitch friends can join, with a setting that hides it from the list. Quick Pitch is no longer made.
- Making a pitch needs an account. Guests join by link.

**Underneath**
- Engine 4.3.4: physics in C, Lua as the fallback. The golden games match in both.
- The pitch server runs the game (PROTOCOL.md 5c). The app sends its own throws and takes what the server says; it no longer works out other people's throws.
- Home asks the api once (`account/home`). Calls about a pitch say they know every mode, so a pitch playing Baseball can be followed and opened.

**Found by playing it, and fixed here**
- With a controller and no touch, Android's in-game menu could not be used.
- A new player's sign-in could say a right code was wrong.
- Someone who left the lobby still showed as watching.
- Kubb kept the Speedway after a Speed game.

**Tests**
- Removed: `TransferTest`, `OpeningTest`, `TwoEnginesPitchTest`, `StandInTest`. They covered the sealed throw to go, two engines on one pitch and clients judging each other's throws, none of which exist now. `PlayedPitch.kt` is the new stand-in: it runs the engine as the server does.
- The Baseball fixtures from engine 4.1 are replaced by ones from 4.3.
- Unit and desktop tests, the device tests on an emulator (45, 3 skipped) and detekt pass locally. Every mode was played by hand on the emulator beside a browser. In the desktop window: the lesson, solo countdown, menu by keyboard, Pitches, and a Baseball game joined by code through to its end card.

**Not checked:** a race thrown to its end by three people, and Windows and Linux windows by hand.

`versionCode` is left for the release.
