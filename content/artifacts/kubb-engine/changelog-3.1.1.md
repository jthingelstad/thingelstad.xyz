## 3.1.1 (2026-12-14)

- **Throws** remain the same on Standard and Hard. Every golden hash holds.
- **Shares a match with** 3.1.x.
- **For clients** swing Easy's timed release slower; the engine no longer widens it.

Easy now aims on Standard's targets. Hard keeps its smaller ones.

## 3.1.0 (2026-12-14)

- **Throws** change. A baton close to the line comes out low and hard.
- **Shares a match with** 3.1.x.
- **For clients** start new games on 3.1.0. Keep older matches on their own engine.

Aim at a close group and hit both marks for a drive. Pull farther to put more
speed behind it, or raise the arc for a softer shot. The same distance gives the
same default for a single kubb. How the wood collides and scores stays the same.

## 3.0.5 (2026-12-12)

- **Throws** remain the same. Every golden hash holds.
- **Shares a match with** 3.0.x.
- **For clients** the renderer can collect badge facts during verification.

Replays reuse their own canonical snapshots for computer checks. Badge processing
skips the turn history used for interactive replay.

## 3.0.4 (2026-12-12)

- **Throws** remain the same. Every golden hash holds.
- **Shares a match with** 3.0.x, with the same bot name negotiation as 3.0.3.
- **For clients** the paired snapshot and hash call is optional. Check
  `engineVersion.features` for `"snapshotWithHash"`.

The engine now bounds JSON decoding, excludes resignations from Played for both
seats and returns raised kubbs in the selected view consistently. A single call
can return a canonical save, its byte length and its hash. Projection, opening
throws and recording assembly each have their own module. The sliced test runner
rejects incomplete selections and checks the matches each worker actually ran.

