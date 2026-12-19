## 3.2.0 (2026-12-17)

- **Throws** change for ARC, automatic stance, close drives, inkasts and contact. The match
  version moves the golden hashes.
- **Shares a match with** 3.2.x.
- **For clients** keep 3.1 matches on 3.1. Check a throw with its own engine.

Pointer and touch use [the same rounded pieces](docs/PIECES.md) for
contact, rest, aim and the visible mesh. Read `wood.geometry` when the
engine advertises `pieceGeometry`. Grass shares a landing across the
loaded corners. Wood can relay an impact only while carrying pressure.
A short baton leaves level without rotation through 1.1 m. The hand stays
low through 2 m. A drill at zero SPIN leaves without a wrist spiral.
`node tools/development.mjs --field` adds a local practice group.

In a session, ARC sets the launch angle for a person's baton or drilled kubb.
A release before the mark pulls right and one after pulls left. Neither the
tap nor excess power changes the planned elevation. Timed clients mark the
first sample with `timed: true` and show EARLY, ON TIME or LATE. The computer uses
the same timed launch with its own aim and timing errors. The core
alone keeps the crank rules.

A player aiming from the line steps half a metre in toward centre when
the ordinary release would overlap a standing field kubb on their side
or the line runs too close to a centre stake, if the step clears both
and the king. Walking the stance still takes priority.

On grass, when six or seven field kubbs are expected, Pro on the faithful
pieces opens near the corner and builds against a raiseable marker. A retry
aims further in. Other levels and the Playdate keep their existing choices.
A missed baton can now leave an optional aim marker on the fallen kubb it
struck first. The marker only describes the lane.
