## 4.1.3 (2026-12-25)

- **Throws** as 4.1.2. No Kubb hash moves. Baseball Kubb has new rules (rev 4) and a new golden game.
- **Shares a match with** 4.1.x only. Baseball Kubb needs 4.1.3 on every device.
- **For clients** a side may owe a kubb to place in Baseball Kubb. See [docs/CLIENTS.md](docs/CLIENTS.md#413).

**Baseball Kubb, rev 4: the defender places a kubb left standing.** This is the rule of the game's
creator. Until now a field kubb left standing went to the nearest free place of the attacked baseline
by itself. Now the side whose half it stood in stands it anywhere legal on that baseline, before it
throws, one kubb at a time. The computer takes the place a person is offered first.

A kubb placed by hand in Baseball Kubb, left standing or a penalty kubb, may not touch another
(`baseball.tune.placeClear`). In Kubb a penalty kubb still only may not overlap one.

`need().variant.first` names the field kubbs standing on or by the baseline: they look like base
kubbs, score nothing and must fall first, so a client can mark them.

## 4.1.2 (2026-12-24)

- **Throws** as 4.1.1. No Kubb hash moves. Kubb 99 has new rules (4) and a new golden game.
- **Shares a match with** 4.1.x only. Kubb 99 needs 4.1.2 on every device.
- **For clients** sync play and replay together. See [docs/CLIENTS.md](docs/CLIENTS.md#412).

In Kubb 99 a player who never threw could win. A kubb sent to a lane lands only after that lane's
own baton, so a lane that did not throw never took a crack, and at the 10-minute limit the fewest
cracks wins. Now every kubb still waiting for a lane at the limit counts as landed. The place shown
during a game is worked out the same way.

A throw from another player whose `input` is not text could be applied and then fail the call,
leaving the match a throw past the client. Such an `input` is now left off the recording. No client
sends one.

## 4.1.1 (2026-12-23)

- **Throws** as 4.1.0.
- **Shares a match with** 4.1.x only, with matching revisions for modes.
- **For clients** sync; nothing else to change. See [docs/CLIENTS.md](docs/CLIENTS.md#411).

A client that takes over a throw from a player who went away now has its own dial at once,
with the marks the timed hand needs. Before, it kept the last dial that player had shown,
and THROW could not start.

## 4.1.0 (2026-12-23)

- **Throws** change in ordinary Kubb. The core defaults and mode rules stay the same.
- **Shares a match with** 4.1.x only, with matching revisions for modes.
- **For clients** use 4.1 for new app 4.0 games once play and replay support it. See [docs/CLIENTS.md](docs/CLIENTS.md#410).

On the pointer and touch tunes the computer now times POWER and RELEASE on
the same hand as a person in Kubb, from the opening throw through the last
king attempt. With the version held at 4.0, changing the hand alone changed
32 of 35 golden games and four winners. The 4.1 fixtures also include the
new minor in every snapshot. Earlier games still require their own engine.

## 4.0.18 (2026-12-23)

- **Throws** as 4.0.17 in Kubb. The preview modes have new revisions and golden games.
- **Shares a match with** 4.0.x in Kubb. All four modes require the new revisions.
- **For clients** sync play and replay together. See [docs/CLIENTS.md](docs/CLIENTS.md#4018).

The computer now times both presses on the same hand a person uses, including
the opening throw and throwing kubbs back in. A race counts time spent swinging
and starting over. Both parts of the first field lesson start at 40 degrees.

## 4.0.17 (2026-12-23)

- **Throws** as 4.0.16. All mode revisions and Kubb hashes hold.
- **Shares a match with** the same releases as 4.0.16.
- **For clients** no change. See [docs/CLIENTS.md](docs/CLIENTS.md#4017).

The Gym can give a computer the same three presses as a person. The
measurement, let-downs and launch are shared. No game opts in yet.

## 4.0.16 (2026-12-23)

- **Throws** as 4.0.15. Kubb plays as 3.3.4.
- **Shares a match with** 4.0.x, subject to the same mode minimums as 4.0.15.
- **For clients** optional three-press hand and single field kubb in practice.
  See [docs/CLIENTS.md](docs/CLIENTS.md#4016).

A timed client can draw both marks from the plan and give the session the hand's
two raw angles. The session measures the same timed stroke the game already records.
No change to computer throws, old inputs, actions, checks or saved games.

## 4.0.15 (2026-12-22)

- **Throws** as 4.0.14: no golden hash moved, Kubb's or a mode's. Kubb plays as 3.3.4.
- **Shares a match with** 4.0.x, except Kubb 99, which needs 4.0.15 on every client in the game.
- **For clients** nothing to change beyond the sync for Kubb; a client that offers game modes, and a
  service that checks races on a pitch, see [docs/CLIENTS.md](docs/CLIENTS.md#4015).

**A race the line alone decided has no winner.** `modeFacts` with `lateness` judges a race between people
by their own times and again by when their last throws reached the pitch. When the two differ it says
`tooClose: true`, and every seat is tied, `how: "too-close"`.

**A lost baton to go no longer holds the match.** In a blind throw to go, `togoRetract` takes a side's
commitment back while no other person's side has committed, and it throws again. Once one has,
`togoForfeit` gives the throw to go to the other side. Announced as `togoRetract` and `togoForfeit`
([docs/SESSION.md](docs/SESSION.md#a-lost-baton-to-go)).

**A resignation can end a game mode's match at once.** `resign` with `now: true` ends it in every
phase, where it used to wait for the side's own turn. Kubb is as before. Announced as `resignNow`.

**A game of a mode has one version, and one place decides whether it can be played.** `modes` gives it
as `version`: the mode's `rev`, and after it a game's own rules number ("1.3" for Kubb 99). A client
announces that number and START needs it, so two versions of Kubb 99 can no longer begin a match that one
of them then refuses. The modes' golden games now hold Kubb 99 and Power Kubb at Pro, and each match may
move only when its own game's version goes up.

**Kubb 99 says what a baton did with the kubbs sent to its lane, and what the next one brings.** Two
additions to each lane's view, `next` and more in `last`, so no client works the landing rules out again.

## 4.0.14 (2026-12-22)

- **Throws** as 4.0.13: no golden hash moved, Kubb's or a mode's. Kubb plays as 3.3.4.
- **Shares a match with** 4.0.x, except Kubb 99, which needs 4.0.11 or later on every client in the game.
- **For clients** nothing to change beyond the sync; a service that checks games kept by one device, see
  [docs/CLIENTS.md](docs/CLIENTS.md#4014).

**A Kubb 99 game kept by one device is checked as that device played it.** With `oneDevice: true`,
`modeFacts` and `replayLoad` hold its throws to the order of their times, a person's throw to the
kubbs that had reached them, and a computer's rival to the seed's. Without it every answer is as before.
A page back from a long pause sends every computer throw that was due before the person's own throw or mark.

## 4.0.13 (2026-12-22)

- **Throws** as 4.0.12: no golden hash moved, Kubb's or a mode's. Kubb plays as 3.3.4.
- **Shares a match with** 4.0.x, except Kubb 99, which needs 4.0.11 or later on every client in the game.
- **For clients** nothing to change beyond the sync; see [docs/CLIENTS.md](docs/CLIENTS.md#4013).

[3.3.4](#334-2026-12-22) merged forward: a thrown kubb judged in is never left where it cannot be
raised, which stopped the match. It is the same in the modes that throw kubbs in, Power Kubb and
Baseball Kubb. A resignation that ends a match already stuck moves no inning or effect on.

## 4.0.12 (2026-12-22)

- **Throws** as 4.0.11: no golden hash moved, Kubb's or a mode's. Kubb plays as 3.3.3.
- **Shares a match with** 4.0.x, except Kubb 99, which needs 4.0.11 or later on every client in the game.
- **For clients** nothing to change beyond the sync, unless a client offers Speed Kubb; see [docs/CLIENTS.md](docs/CLIENTS.md#4012).

**A computer's throw in a race no longer stops the picture.** A race's `frame` worked out each
computer's throw whole in the frame it was due, 40 ms at the middle and 270 ms at worst in a Kubb 99
game under wasmoon on a desktop, several times that on a phone.

- With `frame { slice }` it is worked out from the moment the lane's last throw is recorded, seconds
  before it is due, a slice a frame ([docs/SESSION.md](docs/SESSION.md) "Throws worked out ahead"). The
  frame it is due only records it. This client's own throw has its slice first.
- Every action, its order and its hash are those of throws worked out whole: King Race's recorded
  matches and a Kubb 99 game, at slices from one step up, and with eight throws in progress at once.
- A race's hash writes only the lane that changed, not all eight.

## 4.0.11 (2026-12-22)

- **Throws** as 4.0.10: no golden hash moved, Kubb's or a mode's. Kubb plays as 3.3.3.
- **Shares a match with** 4.0.x, except Kubb 99, which needs 4.0.11 on every client in the game.
- **For clients** nothing to change beyond the sync, unless a client offers Kubb 99; see [docs/CLIENTS.md](docs/CLIENTS.md#4011).

[3.3.3](#333-2026-12-22) merged forward: a person's circle starts the baseline's kubbs at one end
and works across, in Kubb and in every mode thrown at Kubb's baseline (Power Kubb, Baseball
Kubb and the lanes of Speed Kubb).

**Kubb 99: kubbs that happen to line up go down together.** A kubb sent lands anywhere in an area 1.2 m
square, touching nothing, where 4.0.9 kept it 0.35 m from the others in the whole field.

- A baton at two or more field kubbs takes two or more 12% of the time at Beginner, 21% at Club and
  23% at Pro, from 2% at Beginner. Every kubb counts toward cancelling and attacking, with no
  bonus on top: tried over 30 games a level, one made no clear difference.
- The `multi` event and a lane's `last.took` say how many one baton took.
- A finished game's seats have `cracksTaken`, `ko`, `mostDown` and `clears` (`modeFacts`).
- The game's rules number is 3: every client in a Kubb 99 game needs 4.0.11.

## 4.0.10 (2026-12-22)

Never released on its own: it ships in 4.0.11.

- **Throws** as 4.0.9: no golden hash moved, Kubb's or a mode's. Baseball Kubb's `rev` stays 2, and
  its games under way go on.
- **Shares a match with** 4.0.x. A Baseball Kubb game longer than six innings needs 4.0.11 on every
  client in it.
- **For clients**: nothing, unless a client offers Baseball Kubb's innings; see
  [docs/CLIENTS.md](docs/CLIENTS.md#4010).

**Baseball Kubb is six, seven, eight or nine innings**, chosen before the game
(`variantOptions.innings`). Six is the default, and the same game to the hash as before. Every rule
about the last inning follows the number: batons without limit, home not batting when it leads,
the walk-off, then kings and the throw-off.

- `modes` describes a mode's options (`options`: each with its name, default, and choices with
  their words), so a client draws them all with one piece of code. A definition gives them as data,
  `choices` (core/modes); the engine checks what is chosen and never writes a default.
- Each option is a feature a client announces (`variant:baseball:2:innings`). START is refused, with
  `why: "variant"`, while a player's client lacks an option the host chose.
- `mayPlay` and restore refuse a game whose options this engine does not have.
- A finished game's seats have `length`, the innings the game was to have.
- `tools/baseballgames.lua --innings` measures games of any length.

## 4.0.9 (2026-12-22)

Never released on its own: it ships in 4.0.11.

- **Throws** as 4.0.8: no golden hash moved, Kubb's or a mode's. King Race plays as it did.
- **Shares a match with** 4.0.x, except Kubb 99, which needs 4.0.11 on every client in the game.
- **For clients**: nothing, unless a client offers Kubb 99; see
  [docs/CLIENTS.md](docs/CLIENTS.md#409).

**Kubb 99: a kubb sent to a lane lands in its field.** In 4.0.8 it stood one of the lane's own base
kubbs back up, so nobody could tell what had been sent, and there was never a reason to aim
anywhere but the baseline.

- A kubb lands standing between the middle line and the far baseline, at a spot drawn from the
  seed, clear of everything there. No base kubb a lane has knocked down stands up again before
  a clear.
- The field goes first, by Kubb's own rule: a base kubb struck while a field kubb stands is stood
  up again and worth nothing. The king is open when all are down.
- A field kubb is worth what a base kubb is. The pressure (now x2 from 45 s, one more every
  30 s) multiplies what a throw cancels and sends, and one more kubb may land on a baton with
  each step.
- A field holds five. One more cracks the lane and sweeps the field. Three cracks or an early
  king is out, as before.
- The view gives every kubb sent its sender, where and when it lands, what waits, and each
  lane's place while it is still in; events for landing, crack and out say who did it.
- A game of 4.0.8's rules is refused on restore, in words and with `code: "rules"`. Kubb 99's
  rules have their own number (`variantOptions.rules`, and `rules` in `modes`' entry for the
  game), so King Race's games under way are untouched.

A mode's definition may have `spareKubbs`, kubbs beside the ten. The race has a new optional
hook, `laneProblem`.

## 4.0.8 (2026-12-22)

- **Throws** as 4.0.7: no golden hash moved, Kubb's or a mode's. King Race plays as it did.
- **Shares a match with** 4.0.x. Speed Kubb's new game needs 4.0.8 on every client in it: an
  earlier 4.0 engine refuses it ("Speed Kubb has no game many"), so offer it only where every
  member runs 4.0.8 or later.
- **For clients**: nothing, unless a client offers the new game; see
  [docs/CLIENTS.md](docs/CLIENTS.md#408).

**Kubb 99 (working title), Speed Kubb's second game** (`game = "many"`). Two to eight lanes race at
once, each on King Race's lane, and the kubbs a lane knocks down land on its rivals.

- A throw's kubbs, times the pressure (×1, then ×2 from 90 s and one more every minute), first
  cancel the ones waiting for its lane; the rest go to one rival, landing 1.5 s later.
- After every baton, up to two waiting kubbs land. Each stands a knocked base kubb back up,
  or cracks a full baseline (never in the first 20 s).
- Three cracks, or an early king, and the lane is out. A clear (the five, then the king) sends
  two more, heals a crack and sets the pitch up fresh. The last lane in wins.
- Every number is in `RULES` in `modes/speed/many.lua`, and the name is in one place, `MANY.name`.
- The view gives each lane its cracks, kubbs incoming and in flight, clears, kubbs sent, the
  lanes it put out (`ko`) and who put it out (`by`), when it went out (`outAt`) and its place
  (docs/CLIENTS.md "4.0.8").

A throw action carries `to` (the rival, drawn from the seed among the lanes its sender saw
still in) and `got` (the kubbs it has seen arrive). With those, what lands on a lane is a
function of its own actions: every order of the log gives one hash, and no history is kept.
The race fills both fields in `frame` and for the computer.

An eight-lane game's snapshot stays near 34 KB in measured games (the pitch allows 64 KB). A lane's score sheet
keeps no batons, and the exact pose of a piece that never moved is dropped.

The race has new optional hooks for a game (`record`, `stamp`, `actProblem`, `initRec`,
`recFields`, `recProblem`, `liveKey`). King Race declares none of them.

**Late throws, reported** (both race games): `modeFacts { verify, lateness = true }` refuses
no throw for being late. For each lane it gives `late` = { most, over, last }: the ms its
stamps were after its own `t` at worst, how many were over 2 s, and its last throw's.
`sameWinner` says whether the winner holds once each finish is moved back by its last throw's
lateness past 2 s. The limits are the check's. Without `lateness`, a throw over 2 s is
refused as before.

**Kubb 99: `got` has a lower bound at the end.** A replay (and so `modeFacts` with verify)
holds a throw's `got` to every kubb due 20 s before it (`RULES.lag`) whose sender's throw
is earlier in the log. A live peer never asks it, so a slow line is never refused while it
plays.

**Only computers left**: the race view says `computersOnly` once every person's lane is done
and computers are still racing. The host may then play the rest at once with `cpuPlay`, in
slices or in one call. Every computer action comes out the same, in the same order.

**Bot names to 7, and `cpu` in a race's facts.** A level's bots are numbered up to 7
(`botnames.MAX`, a race's most computers), so "Beginner Bot 7" is a bot's name and the names
check takes it: a race of eight against seven computers can be checked and paid.
`names.botRules` says `max = 7`. Each seat of a race's facts (`modeFacts`) has `cpu = true`
when the computer plays that lane, from the race's own seating (absent on a person's), so the
check can tell a person's lane from a computer's in a race of more than two.

A new test plays both race games at 2, 4 and 8 lanes in mixes of their lanes, with no hash
per action, to one snapshot byte for byte (`tests/lua/session/test_mode_speed_shuffle.lua`).

## 4.0.7 (2026-12-22)

- **Throws** as 4.0.6 in Kubb, Power Kubb and Speed Kubb: none of their golden hashes moved.
  Baseball Kubb's rules changed: its `rev` is 2 and its golden hashes moved.
- **Shares a match with** 4.0.x. A Baseball Kubb match is shared only at the same `rev`.
- **For clients** that show Baseball Kubb: six innings, a new ending and new events; the rest
  need nothing. See [docs/CLIENTS.md](docs/CLIENTS.md#407).

**Baseball Kubb, rev 2: the rules changed.** Six innings (`tw.baseball.INNINGS`, read as the game is
played); what the ninth had is the last inning's: the unlimited batons to three strikes, home not
batting when ahead, the walk-off.

- *An early king* (the king down while a kubb of the defender's stands) is no longer a strike: the
  throw counts for nothing, the other side gets a run and a king in its own cell for that inning,
  the pitch is set up fresh and the half is over. If it puts home ahead in the top of the last
  inning, home does not bat; in the bottom of the last it gives away the game.
- *A king on the rebound* counts: when one throw knocks down everything the defender had left and
  then the king, struck after the last of those kubbs, the bases score, then a run and a king.
- *The last field kubb and a base in one throw*: the base counts only when the baton struck a field
  kubb before it struck any base; otherwise it is stood up again, the field kubb stays down, and it
  is not a strike.
- *Tied after the last inning*: more kings wins (`how` "kings"), then the throw-off as before.
- The computer can keep its lines further from the king (the mode's `kingFear`, through the
  setup's `kingTune`, which core/cpu's field.king reads in place of its own margins). Built
  switched off (1): 1.5 measured no different, with no early kings at either.

**The world records the baton's own first touches**: each body's `batonT` (world.result), the first
moment the thrown piece itself struck it, beside `touchT`; the baton outcome carries both as maps
(`touchT`, `batonT`; docs/notes/rules-engine.md "Baton outcome"). Kubb's rules do not read them, and
`tools/physdump.lua`'s output is bit-identical.

- `showAim` ignores an aim it could not draw (no finite `x` and `y`, or another number that is
  not finite, or a `phase` or `on` that is not text) and answers `{}` with nothing changed.
  An aim without `x` used to leave the session's stance unset: every later `frame` and `view`
  failed until a whole aim came, and in a race a `frame` failed after it had applied the
  computer's throws.
- A throw whose predicted landing is not a finite number (a launch speed of thousands,
  backwards) answers in JSON: its recording has no `landing`. It used to be taken and then
  answer `json: NaN`, so the caller saw an error for a throw the session had applied.
- A throw whose `how` is not the one set up is refused (`ok = false`, the session as it was):
  a baton is `"baton"`, a kubb `"lob"` or `"drill"`. Any other `how` used to fly as a kubb.

## 4.0.6 (2026-12-21)

- **Throws** as 4.0.5: no golden hash moved, Kubb's or a mode's.
- **Shares a match with** 4.0.x.
- **For clients** that play a race: each action a frame makes has its own hash, and a member
  who owns no seat throws for nobody; see [docs/CLIENTS.md](docs/CLIENTS.md#406).

**A race frame's hashes**: a race's `frame` applies every action due before it returns (a computer
catching up after a tab was away, a computer's throw and a mark together), so a client that hashed
after the frame sent the last hash with each. `frame` now returns `hashes`, beside `actions`: the
race's hash just after each action (false for a sliced throw, whose hash comes with the `later`
result as `hash`). The host's close never goes in a frame that starts a sliced throw; it comes on a
later frame, so every hash is one a peer reaches.

**A watcher is no racer**: `setControl { me }` with a `me` that owns no seat left this client
throwing for the first person's lane in its sides; it now throws for nobody. Without `me` or
`lane`, the first person's lane in the list is still this client's.

**Names check**: a forged race lane with no options is refused in the check's own words, not a
plain error.

## 4.0.5 (2026-12-21)

- **Throws** as 4.0.4: no golden hash moved, Kubb's or a mode's.
- **Shares a match with** 4.0.x.
- **For clients** nothing to change; see [docs/CLIENTS.md](docs/CLIENTS.md#405).

**What a finished game says of a seat** ([docs/MODES.md](docs/MODES.md#what-a-client-does)). `modeFacts`
fills in `result`, `how`, `resigned` and `vsBot` itself for every game of turns, so a service reads
any mode the same way. `vsBot` is the level the other side throws at, wherever the match's options
say it: a side the computer plays whole, with its level on the player and no `computer` option, was
named at the default level. A race gives the same four itself.

## 4.0.4 (2026-12-21)

- **Throws** as 4.0.3: no golden hash moved, Kubb's or a mode's.
- **Shares a match with** 4.0.x.
- **For clients** that rename a race of three or more players, names by lane; see
  [docs/CLIENTS.md](docs/CLIENTS.md#404).

**A computer lane's actions after JavaScript**: 4.0.3 compared a computer lane's action with its
own by their JSON text, so an action that had been through JavaScript (which writes 22.0 as 22)
was refused: by modeFacts with verify, by a replay's check and by another browser's live check.
They are now compared exactly by value, field by field (`check.firstDiff`, as Kubb's computer
check does: 22 == 22.0), and a refusal names the field that differs. A changed throw or time is
still refused. tests/node/race-json.test.mjs plays a race against the computer and one between
two people under wasmoon, carrying every action as JavaScript does.

**A race against a bot by name**: 4.0.3's names check refused a race against a computer named as
the lobby names one ("Beginner Bot"): lane A carries its rival's name on its side B with nothing
there saying the rival is a computer. A lane's side B is now judged as the next lane judges its own
racer, and held to be exactly that racer's names; a person may still not take a bot's name. The race
restores its lanes without checking their names again, since the whole race has been checked.

**Renaming a race that lists its players**: `renameStart` of a race made from `variantOptions.players`
takes names by lane (`{ C = "<name>" }`) and renames that racer, through the definition's
`race.rename`. A race made from the two sides renames as a match does.

