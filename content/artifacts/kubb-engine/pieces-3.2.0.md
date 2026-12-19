# Piece model and checks for 3.2

The 3.2 pointer and touch sessions use this model. The
offline preview adds a practice layout to the same engine. Playdate
uses the core defaults. Keep earlier recordings on their own minor.
Use [U.S. Championship Rules v4.0, section I.B](https://www.usakubb.org/_files/ugd/3aa048_8c85ba7f0ffd4381b1d463d766307189.pdf#page=2)
for the envelopes. The King uses the upper size. Weights are recommendations.
Photos inform the profiles where the rules leave them open.

| Piece | Millimeters | Recommended g | 3.2 g | Earlier session g | Profile assumptions |
|---|---|---|---|---|---|
| Kubb | 70 × 70 × 150 | 300–500 | 400 | 460 | 6 mm long edges, 1.5 mm end returns |
| Baton | Ø44 × 300 | 200–300 | 250 | 320 | flat ends, 7 mm rim |
| King | 90 × 90 × 300 | 800–1,300 | 1,200 | ~1,521 | nine tips, 6 mm flats, 21.9 mm cut depth |
| Pin | Ø19 × 150 exposed | — | fixed | fixed | 2 mm rim, estimated exposure on one set 130–135 mm |

Field masses are nominal choices within the recommendations. Neither column
records scale readings. The historical session derived King mass from the
density of the Kubb over a full box. That and the old baton override exceed
the recommended ranges. Pin dimensions, radii and the crown cuts remain
estimates. About 80 mm of buried pin is separate from its exposed height.

## Release 3.2.0, December 17

- All computer turns, including the opening toss, go through the same
  `plan.timedLaunch` as the player. The computer uses Standard. Beginner,
  Club and Pro choose strategy, tap errors and legal TILT positions. A
  player's Easy, Standard or Hard setting stays independent. Replay a
  noisy throw through the touch reader in `test_shared_hand.lua`.
- The SPIN slider is signed. From zero to one mark, the magnitude rises
  continuously from 0 to 25 rad/s. Each further mark adds 22 rad/s.
  The inverse mapping checks the plan on replay. A neutral release can
  start turning when air or ground applies torque.
- The marker estimates where a clean drill may stop. See
  [the measurement method](#measuring-the-drill-marker). A real throw
  can still run past the marker, go out or hit another piece.
- Loaded contacts now transport angular momentum across the pose update.
  Two saved low, spinning drills both settle on a side at 240 Hz. The
  final positions remain sensitive to which corner lands first.
- Ground drag used to switch abruptly as a block passed about 30°.
  Blend end and side resistance by the squared vertical component of
  its long axis and its complement. Apply resistance at contacts carrying
  pressure, including the slip created by spin. Limit the impulse so the
  combined force and torque cannot add kinetic energy. The blend and
  turf coefficients need field evidence.
- A returned Kubb could overlap a standing neighbor before the next
  launch. Check the occupied space at the return, even on the last throw.
- For a shaft over a crown groove, retain the other flank when it also
  lies in contact range. Otherwise a micrometer either way can reverse
  recoil as the single nearest tooth changes. Tests cover either groove
  axis, reflected setups, gaps, contact order and recoil after one step.

- Use the full two-dimensional friction calculation on wood as well as
  turf. Follow a load through all supporting pieces before letting a
  stack sleep. Two neighbors touching in the air have no ground support.
- Separate distinct corner arrivals on fast drills. Solve the resisting
  torque while updating pressure and slip. A contact that loses all its
  pressure loses the associated torque too.
- Follow each corner around the foot and share fast grass impacts over
  a finite loading distance. See [Grass contact](#grass-contact) for
  the provisional stiffness and limitations.

- Discard unloaded trial impulses before rebound and report only
  contacts that retain a positive net load. In a three-piece drill,
  pressure reaches the second neighbor through the first. It used to
  jump directly to the farther piece when the launch moved 10 µm.
  Compare `test_pair_rotation.lua` and `test_support_symmetry.lua`.
- Measure tangential convergence by vector length. Turning the entire
  contact patch through 45° should leave that decision unchanged.
  On a centered strike, include both equally deep supports where a
  flat baton end meets a rounded edge. Keeping just one gave the baton
  a spurious 0.091 m/s of sideways speed in the 1.8 m regression.
- A set of four contacts on nearly parallel faces can alternate
  between different choices of which points bear a load. At the
  iteration limit a trial still had roughly +0.406, −0.023, 0 and
  −0.382 N·s on those points. Clipping only the negative loads let
  energy grow without bound. When that search fails, solve the small
  subsets for nonnegative loads with no remaining closing point.
  `test_impact_energy.lua` checks each tick of the 2 m strike in both
  directions, including contact with the rear Kubb and natural rest.

Run the focused checks with
`lua5.4 tests/lua/run.lua tests/lua/session/test_{equipment,flat_hand,shared_hand,cpu_guide,packed_impact,support_drag,rim_load,pair_rotation,coupled_dig,ground_split,ground_foot,support_graph,crowded_lower,long_baton}.lua`
in a shell with brace expansion. For a visual comparison generate the
inspector below. Earlier results farther down are checkpoints in the
development history. Reproduce historical controls on their original
commits. Today the shape comparison uses the current session tune.
