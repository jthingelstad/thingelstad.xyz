## 4.0.3 (2026-12-21)

- **Throws** as 4.0.2: no golden hash moved, Kubb's or a mode's.
- **Shares a match with** 4.0.x.
- **For clients** that offer a game played as a race, the race's calls and view; see
  [docs/CLIENTS.md](docs/CLIENTS.md#403).

**Races** ([docs/MODES.md](docs/MODES.md#races), [docs/notes/races.md](docs/notes/races.md)): a game
whose `play` is `"race"` has every player throw at once, each on a lane of their own, a match of the
mode's own inside the race. Lane actions carry `lane` and `t` (ms since GO) and commute, so every
order of the pitch's log gives one hash; an action refused for its `seq` is sent again unchanged;
the race is won on `t`, any number of lanes, and a game may declare events that cross from one lane
to another. A computer lane throws at a pace drawn from the seed. A restore holds the race's own
table to exact keys, types and words, its result to its records and its records to its lanes.
A definition's `throwLevels` lists the throw levels a mode takes; everyone else is held to the first.
`showAt` takes `lane`. `modeFacts` holds a race's actions to the pitch's stamps (`ts`, `started`) and
says `stamped`. Mode goldens gain a race.

## 4.0.2 (2026-12-21)

- **Throws** as 4.0.1: no golden hash moved, Kubb's or a mode's.
- **Shares a match with** 4.0.x.
- **For clients** that offer game modes, more fields on a recording and a view that may name its
  frame; see [docs/CLIENTS.md](docs/CLIENTS.md#402).

**One throw out of the ordinary** (`world.new`'s `opts.special`, off unless a mode's `setup` hook
puts it on the throw): its own gravity and air, more fixtures on the pitch, a longer baton, a kubb
that nothing moves and that stops the baton dead, and a push outward from where the baton comes to
rest. The computer's Choose goes round such a box (`cpu.tune.round`). Without it a world is what it
was: `tools/physdump.lua` is bit-identical both ways.

A mode may have boxes of its own standing on the pitch (the `boxes` hook): what leans on one is
held up while the pieces settle between throws. A recording's `result` has `blast` and `shieldHit`,
a longer baton has `long` wherever it is drawn from, and a mode's view may name the `frame` its
places are in, turned with the items ([docs/MODES.md](docs/MODES.md)).

## 4.0.1 (2026-12-21)

- **Throws** as 4.0.0: no golden hash moved, Kubb's or a mode's.
- **Shares a match with** 4.0.x.
- **For clients** that offer game modes, `game` beside `variant`; see
  [docs/CLIENTS.md](docs/CLIENTS.md#401).

**Several games in one mode** ([docs/MODES.md](docs/MODES.md#several-games-in-one-mode)): `games` in a
definition, each with its own fields and hooks over the mode's, and `play`, turns or a race. A match
names its game in `game` beside `variant`: its options, saved state, view, pitch document and
`modeFacts`. A mode of one game never has the key.

`docs/MODES.md` also says how a service without the engine reads whose turn it is from a snapshot,
held to `need()` by a test.

## 4.0.0 (2026-12-21)

- **Throws** as 3.3.2. Every hash moved, for one reason: a snapshot names its engine's
  major.minor. Played under 3.3's name the corpus is 3.3.2's, hash for hash
  (`make golden-as REF=v3.3.2`).
- **Shares a match with** 4.0.x. A Kubb match stays on 3.x, whose engine every client carries.
- **For clients** nothing yet: no app takes 4.0. See [docs/CLIENTS.md](docs/CLIENTS.md#400).

**Game modes** (`core/modes`, [docs/MODES.md](docs/MODES.md)). The boundary another game can be
played through on Kubb's pitch, throw and physics: a definition with hooks for its options,
start, throws, own action, computer, view and ending; the match option `variant`; the action
`{ type = "variant" }`; `need().variant`; and the call `modes`. A match without a `variant` is
Kubb, with the snapshot it always had but for the engine it names.

**A game mode's pitch** ([docs/PITCH.md](docs/PITCH.md#a-game-modes-pitch)). The document's
`variant`, written once by `setPitch`; the mode's own seats, scenes and options; always invite
only. START and `mayPlay` refuse, in words, a client without the mode or at another revision;
`pitch.memberFeatures` is what a client announces.

**A finished game's facts**: the mode's hook `facts`, and the call `modeFacts`, which plays a
game again, checks it and gives each seat's. `engine.json` lists the bundle's `modes`.

**Two lines.** `release/3` carries 3.x, what the apps ship; `main` is 4.0
([docs/VERSIONING.md](docs/VERSIONING.md#two-lines)).
