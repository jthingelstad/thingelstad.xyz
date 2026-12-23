## 3.3.2 (2026-12-21)

- **Throws** as 3.3.1: no golden hash moved.
- **Shares a match with** 3.3.x.
- **For clients** nothing to change; the Playdate may name the `handheld` profile instead of
  setting the engine's fields itself; see [docs/CLIENTS.md](docs/CLIENTS.md#332).

**Tune profiles** (`core/profile`). A client names a profile once at setup,
`tw.profile.use("handheld")`, instead of writing into the engine's tables. `handheld` holds
the Playdate's settings as data: `cpu.raising.pro` `apart`, `cpu.tune.king.step` 0.3,
`names.max` at namegen's 16, and two caches in front of `flight.speedForCarry` and raising's
`options` and `obstruction`, `core/carrycache` and `core/raisecache`. The caches moved here from
the Playdate game with their tests, which check that they give the engine's own answers.
No profile is the default, so nothing the goldens play changes.

Maintenance, no change to play. The physics step's `run` (`core/world.lua`, about 1,540
lines) is now a short driver over named stages, `DRAG.stageForces` through
`DRAG.stageSettle`, one per phase it already had (forces, pairs, ground, prepare, solve,
integrate, relax, restitution, store, settle). Each takes what it reads of the step and
returns what a later stage reads; the code inside each is the old phase moved, not changed.
`tools/physdump.lua` is bit-identical with the core's defaults and with `--web`, sampled and
every step, and both golden corpora are unchanged. One call a stage a step costs about 1% of
a throw under wasmoon by count (234,316 steps in the core corpus, ten calls a step), below
what interleaved timings can see: the core corpus took 8.317 s before and 8.321 s after,
averaged over six runs each.

## 3.3.1 (2026-12-21)

- **Throws** as 3.3.0: no golden hash moved.
- **Shares a match with** 3.3.x.
- **For clients** nothing to change: the sync drops `tune/drillaim.lua`, and `engine.json`
  lists every call (`calls`) to diff wrappers against; see [docs/CLIENTS.md](docs/CLIENTS.md#331).

Maintenance, no change to play. `tune/drillaim.lua` leaves the bundle for
`tools/drillaim.lua`: no engine module had read it since 3.2, whose plan reads
`tune/fieldaim.lua`; its tools (`tools/courtaim.lua`, which had stopped loading it, and
`tools/check-drill-aim.lua`) read it there. A generated table's header names the engine
minor it was generated at, the command and the seeds, and the golden check warns when
hashes move at a later minor (`tests/golden/rule.mjs` `staleTables`); `tune/fieldaim.lua`
(3.2) needed no regenerating for 3.3.0, which changed where a drill is aimed, not where a
release rests. The eighteen world switches marked "development" that every full client turns
on (`tune/faithful.lua`) are marked as such. `world.tune.islandSpeed`, at 0 in every tune and
so never acting, is removed (`tools/physdump.lua`, which takes `--web` now for the faithful
set, is bit-identical before and after, both ways).

**The calls as data.** `engine.json` has `calls`: every method `kubbCall` answers (162: 64 at
the top, `snapshot` among them, and the pitch's, names', neighbours', record mode's, wood's,
the look's and badges' namespaces; `room.` is the pitch's old spelling and not listed again),
each `{ name, namespace?, since }`. `since` was seeded by probing every `v*` tag
(`tools/calls.mjs history`): the first release of the last unbroken run. `make manifest`
writes the list from the engine (`tw.web.api.calls`), keeping each call's `since`;
`make manifest-check` fails when it is not the engine's, and when a call of the base or the
release it contains is gone, or its `since` changed, within a major. `wood.<name>` dispatches
from a table now, with the same results and errors.

**Release gates and docs.** The manifest check requires a `## X.Y.Z` section in
`CHANGELOG.md` and in docs/CLIENTS.md when `version.lua` is above the newest release the base
contains. docs/VERSIONING.md says which engines the clients carry (3.3 beside 3.2, Android
among them) and how a hash-neutral patch to an older minor ships from a `release/<minor>`
branch; docs/DETERMINISM.md points at the count the golden check prints instead of copying it.

## 3.3.0 (2026-12-20)

- **Throws** change for drills: a drill's circle is where the kubb lands (below), so a
  person's and the computer's drilled kubbs fly differently and the golden hashes move.
  Batons throw as on 3.2. Two reference matches with Kubb Stacking on are added (34
  matches).
- **Shares a match with** 3.3.x. A pitch with a player who carries only 3.2 plays 3.2
  (`pitch.engineFor`), and that game plays without Kubb Stacking.
- **For clients** carry 3.3 beside 3.2, add the Kubb Stacking setting and draw a drill's
  circle as its landing spot; see
  [docs/CLIENTS.md](docs/CLIENTS.md#330).

**Kubb Stacking**, a match option, off by default (Jamie, 2026-12-20: "When thrown kubbs
touch in the opposing half, stand them together as a stack where they landed, making them
easier to knock down."). After the inkast is judged, the field kubbs lying in the target
half that touch, through any chain of touches, are one group. A group touching a field kubb
left standing there goes on top of that kubb's stack as the raising begins. Any other group
stands on the first of its kubbs the defender raises: that one is raised as ever and the rest
stand on it, end to end, in id order. The physics decides the rest: a stacked kubb is a body
at its height on the one below, and whether a baton or a thrown kubb takes one kubb or the
whole stack is the world's. `newMatch { stacking: true }`, the pitch document's top-level
`stacking: "on"`, the Playdate's STACKING row. The score sheet notes `N kubbs stacked` and
the game file's header `[Engine:stacking "on"]`. With the option off nothing changes.

**A drill's circle is where the kubb lands** (Jamie, 2026-12-20: "The user should only know
where the Kubb is going to impact the ground. Where the spin eventually puts it should not
be shown to the user."). Until 3.3 the circle was where a clean drill should come to rest:
the throw was aimed short of it by the run on (1.3 to 1.8 m on grass) and aside by the
spin's roll, and its arc ended well short of the circle.
- A person's drill is aimed straight at the circle (`q.landing`: `drill.solveAt` takes
  no run on or roll off), and the live check agrees. Where it runs on and rolls after is
  the throw's to show.
- The computer still chooses where its kubb rests, then aims the landing that brings it
  there as a person would (`autothrow.tune.aimLanding`): its plan's `tx`, `ty` are the
  landing and `a.drill.markerX`, `markerY` the rest it chose, so the same circle, stance,
  arc and spin throw the same throw for either (the shared hand).
- The circle offered is the landing that brings a clean drill to rest at home (about
  3.65 m out on grass, 5.25 m on sand, 4.75 m on snow), and a drill's circle may be as
  near as 1.0 m (`drill.tune.landNear`, `drill.nearFor`; a baton's stays 3.5 m).
- `aim.landing` is true on a drill: draw its marker as a landing spot.
## 3.2.1 (2026-12-20)

- **Throws** as 3.2.0: no golden hash moved.
- **Shares a match with** 3.2.x.
- **For clients** optional: [show the bots' emotes](docs/CLIENTS.md#321).

The bots emote (Jamie, 2026-12-20: "Bots at all levels should use emotes when they are
playing against a person. It needs to be smart though!"). `banter` reads the match after
each action and returns the emote a computer player sends, if any: at a king, a king
toppled early, a missed king shot, two or three kubbs with one baton, a base kubb near the
king, a miss that hands over the line, a penalty kubb, a comeback and the opening, and in
answer to a person's emote. Each level has its own manner (beginner friendly, club sporty,
pro sparing), with caps so it never chatters, and draws from the match seed only, so no
hash moves and every client agrees (docs/SESSION.md "Banter"). The engine advertises
`banter` in `features`.
