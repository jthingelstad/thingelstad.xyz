## Driving from the advantage line (3.1.0)

At one metre 3.0 gave a player who left ARC alone a 3.7 m/s bowl. A bigger
pull also lifted the baton 1.25 degrees for every degree past the power
bar. This made the natural way of putting pace behind a throw miss high.

The default now stays at a release of 6 degrees from 1.5 m in. At one
metre the hand is 23 cm high, the loft is −3.1 degrees and the clean
swing gives 7 m/s. The hand is set by the same carry calculation in the
preview and the throw, using the current kubb aim height of 0.173 m before
flattening. Where the lower end would come too close to the ground, the
plan raises the aim through the face as far as the geometry allows.
The extra pace fades over the last half metre of the short hand. From
two metres out the normal plan applies.

The same curve that checks the flip on a drive reduces the lift from
extra power. A fully checked drive gains speed without that lift. A
high arc keeps the bowl's speed floor and full lift. A miss in timing
or direction still counts. The shared match check uses the same
`plan.shortLoft` as the launch. There is no group detection, extra
impulse, change in scoring or new computer strategy. The computer
levels that use the default drive inherit the new line.

Run `lua5.4 tests/lua/run.lua tests/lua/session/test_close_drive.lua`
for the one-metre wedge across three gaps and three stops. Also run
`lua5.4 tests/lua/run.lua tests/lua/test_drive.lua` for the two older
positions (seed 77). The speed is a gameplay calibration. The tests
measure throws to rest and count misses.
