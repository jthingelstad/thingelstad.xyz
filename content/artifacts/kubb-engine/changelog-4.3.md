## 4.3.4 (2026-12-27)

- **Throws** as 4.3.3. No golden hash moves.
- **Shares a match with** 4.3.x.
- **For clients** sync as usual. See docs/CLIENTS.md "4.3.4".

The session reuses exact launch speeds and flight times. Drills use the flight
time the solver already found. Rounded pieces share collision geometry and
each body allocates its contact arrays at their initial size. JSON encoding
reuses temporary storage. Saving a match builds a field path only on error.

## 4.3.3 (2026-12-27)

- **Throws** as 4.3.2. No golden hash moves.
- **Shares a match with** 4.3.x.
- **For clients** sync as usual. See docs/CLIENTS.md "4.3.3".

Kubb 99 settles a lane directly from its snapshot table. The web runtime releases
source text after compiling a module. Plain JSON strings take a shorter path.
A crowded throw that falls back to Lua drops any rolled-back poses and gets past
the crowded step before trying C again.

## 4.3.2 (2026-12-27)

- **Throws** as 4.3.1. No golden hash moves.
- **Shares a match with** 4.3.x.
- **For clients** sync as usual. See docs/CLIENTS.md "4.3.2".

The native physics context uses less memory and skips repeated landing notifications
the throw has finished listening for. Session hashes run in C when available. The JSON
writer reuses the spelling of common snapshot keys.

## 4.3.1 (2026-12-27)

- **Throws** as 4.3.0. No golden hash moves.
- **Shares a match with** 4.3.x.
- **For clients** sync the Lua and its C or WebAssembly together. See docs/CLIENTS.md "4.3.1".

The physics in C sends each impact once even when Lua takes over a crowded step. A counted
slice uses its full step budget in one call. Kings with the same crown share its edges, saving
about 2 MiB of reserved space per physics context before impact buffers. The generator now
checks changes to the Lua functions whose C is maintained by hand.

## 4.3.0 (2026-12-27)

- **Throws** as 4.2.0, in Kubb and in every mode. Every golden hash moves, because a snapshot names its engine's
  minor (`make golden-as REF=v4.2.0`).
- **Shares a match with** 4.3.x.
- **For clients**: a team lobby for Baseball and Power Kubb, races of up to twelve, and the throw to go together
  where a server runs the match. docs/CLIENTS.md "4.3.0".

**Every mode takes up to twelve players on a pitch.** Baseball and Power Kubb are played by teams of up to six a
side, people and bots, as Kubb is. In Power Kubb a side has one store of power, and whoever is throwing may spend
it. Kubb 99 and King Race have a lane each for up to twelve. In Kubb 99 computers still fill the first eight
lanes; in King Race one joins only a person who would race alone.

**A pitch plays any mode.** The host changes the mode, the game and the scene between matches (`pitch.setGame`), and
everyone stays. A pitch of any mode may be open.

**The throw to go, both at once.** With `togoTogether` both sides swing after one count of 3, 2, 1. Nothing is
sealed: whoever runs the match holds each baton until both are in. A thrower who lets the swing go by loses the
throw to go (`togoMiss`), and with neither side good both throw again (at the third
time neither swings, Team A goes first).

## 4.2.0 (2026-12-27)

- **Throws** as 4.1.8 in Kubb, King Race, Baseball and Power Kubb. A seeded Kubb 99 plays differently. Every
  golden hash moves, because a snapshot names its engine's minor (`make golden-as REF=v4.1.8`).
- **Shares a match with** 4.2.x. A client that carries 4.1 too plays its matches on 4.1.
- **For clients**: one that shows Kubb 99 draws kubbs as they land. docs/CLIENTS.md "4.2.0".

**Kubbs land between throws in Kubb 99.** A kubb sent to a player landed only after that player's next baton. It
now lands when it is due, one at a time: every 5 seconds at first, faster as the pressure rises. A player's aim
and swing carry on when one lands. A player who stops throwing is out in about three minutes, where they used
to stay in to the end.

**A match can run on a server.** One session plays the whole race, with every computer, every landing and the clock,
and each app plays its own lane and is told the rest. The
calls are `serve`, `serveAct`, `serveGone` and `take`: docs/SESSION.md "A race on a server". In a match of turns a
server plays the computers' throws one at a time (`cpuPlay { most: 1 }`), and is told how long each throw lasts.

## 4.1.8 (2026-12-27)

- **Throws** as 4.1.7. No golden hash moves, of Kubb or of any mode.
- **Shares a match with** 4.1.x, as 4.1.7 does.
- **For clients** nothing beyond the sync, and nothing changes until a client builds the C:
  docs/CLIENTS.md "4.1.8".

**The physics in C.** `native/` holds the world's step in C, made from the Lua by `make native-gen`, so the
Lua is still the one source. A host that builds it and opens it before the engine loads has whole throws
run in C, about a tenth of the time, to the same last bit. Without it the engine runs as before: the
Playdate and stock wasmoon need nothing. `native/web/` has it built for the web and for a server. How it works, and what holds it to the Lua: docs/NATIVE.md.

## 4.1.7 (2026-12-26)

- **Throws** as 4.1.6. No golden hash moves, of Kubb or of any mode.
- **Shares a match with** 4.1.x, except a match with two or more people on a team: an older 4.1
  does not know its start (`drillTurns`), so everyone in it needs 4.1.7.
- **For clients** nothing beyond the sync.

**Teammates take turns drilling.** On a team of two or three people the player listed first threw in every
turn's kubbs. They now go round the team, turn by turn, as they already did on a team with a computer
player. `matchOptions` asks for it with `drillTurns` when a team has two or more people, and the start keeps
it, so a match already played or under way goes on as it was.

## 4.1.6 (2026-12-25)

- **Throws** as 4.1.5. No golden hash moves, of Kubb or of any mode.
- **Shares a match with** 4.1.x only, as 4.1.5.
- **For clients** nothing beyond the sync. Take this one, not 4.1.5.

**The view while the other side's baton for first is awaited is the player's own on a pitch too.** 4.1.5 told
whose view it was from `control.togo`, which `seats.controlFor` leaves empty once the baton is in, and a host
controls both sides: on a pitch its fix did nothing. The side is now the one `setView` shows the pitch from,
else the only one controlled, and a `setView` that comes after the restore is followed. Display only.

## 4.1.5 (2026-12-25)

- **Throws** as 4.1.4. No golden hash moves, of Kubb or of any mode.
- **Shares a match with** 4.1.x only, as 4.1.4.
- **For clients** nothing beyond the sync.

**A session restored while the other side's baton for first is awaited shows the pitch as its thrower saw
it.** It was set up for the side that still owed a baton, or for none, so with `setView` the thrower's own
pitch came turned: the far end, and sky. `restore` with a control, and `setControl`, now set the view up from
the one side this client plays (`Session:togoWait`). Display only: no snapshot, hash or action changes, and a
session that was never restored shows what it did.

## 4.1.4 (2026-12-25)

- **Throws** as 4.1.3. No golden hash moves, of Kubb or of any mode.
- **Shares a match with** 4.1.x only. Kubb 99 on a shared pitch needs 4.1.4 on every device.
- **For clients** Kubb 99 can be played on a shared pitch. See [docs/CLIENTS.md](docs/CLIENTS.md#414).

**Kubb 99 on a shared pitch, for one to eight people.** The race always took eight lanes; the pitch
seated one a side. Its lobby now holds up to four people a side. At START they take lanes A, B, C,
... in the order they came and computers fill the rest to eight, at a level the host picks. The match's
players are then by lane, `A` to `H`, and the calls that say who acts answer by lane. Its rules are as
they were (4), and King Race and every other game are unchanged.

On a pitch the host may also put out a person who has gone (`leave`), so nobody waits ten minutes for
them and nobody wins by being away. The pitch server judges who has gone.

A replay made from a race's options, not its first snapshot, now passes the names check when the race
lists its own racers. Renaming a race's start also renames the two sides that carry the first racers' names.

