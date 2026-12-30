---
title: 'Kubb: Throwing Wood'
summary: 'A game of Kubb for the Playdate, thrown with the crank. Jamie began it in November 2026, and its core became the Kubb Engine, which the web and iPhone games run too. On November 27, 2026, Jamie sent version 1.1.1 to Panic for the Playdate Catalog. Version 1.7.1, with a timed throw on the crank, was on the game’s page to sideload from December 6, and version 3.2.0 followed on December 18. Version 4.0.0, there since December 28, plays Baseball Kubb against the Playdate and runs the engine’s physics in C.'
collection: Games
status: active
url: null
started: '2026-11-13'
topics:
  - play
  - agents
sources:
  - kind: website
    url: https://playdate.thingelstad.xyz/throwing-wood/
    role: distribution
  - kind: github
    repository: jthingelstad/throwingwood-playdate
    role: implementation
  - kind: website
    url: https://www.thingelstad.com/2026/11/27/i-submitted-kubb-throwing-wood.html
    role: reference
connections:
  - to: kubb-engine
    label: runs the core of
    detail: The rules, physics, throw and computer thrower began here and became the Kubb Engine on November 17, 2026. The game carries the engine’s core from a tagged release, byte for byte.
    source: https://github.com/jthingelstad/playdate-kubb
  - to: kubb-throwing-wood-web
    label: is played in a browser as
    detail: The same game, with the same rules and physics, at throwingwood.com. The Playdate’s 32-bit numbers never agree with the browser’s to the last bit, so the two cannot share a match.
    source: https://throwingwood.com/
  - to: planet-kubb-score
    label: writes its games in
    detail: Every finished match is saved as a game file in Planet Kubb Notation, the system Jamie began on Planet Kubb in 2012.
    source: https://thingelstad.xyz/things/planet-kubb-score/
face: the-hit.png
bundles:
  - id: release-candidate
    title: '0.9.5, the release candidate'
    caption: The build that went up on November 15, 2026 for anyone to sideload, two days after the first line of code, as the game’s Simulator tests drew it at twice the Playdate’s size, with twenty-six seconds of it in play, filmed frame by frame from the same tests. The names on the teams and players are the tests’ own.
  - id: release-notes
    title: The release notes
    caption: Every version from the first test build to 0.9.7, as the game’s repository keeps them on November 19, 2026.
  - id: version-1
    title: 'Version 1, and the Catalog'
    caption: The release notes at the game’s tag v1.1.1, November 27, 2026, the build Jamie sent to Panic, and the top of the game’s page on the Playdate games site on December 1, 2026.
  - id: real-games
    title: Tuned against real games
    caption: The counts behind the computer’s throwing, from November 16, 2026. Each sets 150 recorded tournament games beside 150 matches the game played against itself with its full physics, both read from their game files and counted the same way.
  - id: a-missed-kubb
    title: Six batons, one kubb
    caption: A tester’s report from the web version on November 16, 2026, and what came of it. The replay and the share card are the game’s own; the sketch and the chart were drawn for this page from the game’s tests.
  - id: three-checks
    title: Three checks on the physics
    caption: The tools built on November 16, 2026 to check the physics without waiting for play tests, and what each found that evening. The charts were drawn for this page from their reports, which are here as they came out.
  - id: night-fixes
    title: What the fixes did
    caption: The physics fixes made in the night of November 16 to 17, 2026, measured by the same three checks before and after. The charts were drawn for this page from the tools’ output on the game’s main branch and from the figures its notes keep.
  - id: on-the-device
    title: On the device
    caption: The performance check of November 20, 2026, run on a Playdate with game 0.9.8. The chart was drawn for this page from the table in the game’s pull request. No picture of 0.9.8 or 0.10.0 is kept yet.
  - id: the-throw
    title: The throw
    caption: One baton from wind-up to wood, on the practice pitch, as the Playdate Simulator drew it on November 13, 2026, the first day of building.
  - id: a-match
    title: A match
    caption: Two teams passing one Playdate, from the same day, and the first match played on the real thing.
  - id: the-brief
    title: The brief
    caption: What a design session was asked on November 13, 2026, with the game playing and no look yet, and five more screens from that day’s build to set beside the ones above.
  - id: woodcut
    title: 'The look: Woodcut'
    caption: The look the design session settled the same day, three tones, hard shadows and a white pitch. Jamie approved it that day, and the game is drawn in it now. The boards set their words in two web fonts that stand in, Londrina Solid and Space Grotesk; the game is to draw its own 1-bit fonts.
  - id: woodcut-screens
    title: Screens in the new look
    caption: The screens from the brief drawn again in Woodcut, at twice the Playdate’s size. They are mock-ups, not captures. ASH and BIRCH stand in for team names, which the game cannot take yet.
  - id: later-screens
    title: Later screens, sketched
    caption: Parts of the game that were not built yet, sketched in the same session so the look was ready for them. The games, names and scores on them are made up.
  - id: launcher
    title: Launcher
    caption: How the game is to look on the Playdate’s home screen.
  - id: version-1-7-1
    title: 'Version 1.7.1, the timed throw'
    caption: The game’s release notes as its repository had them on December 6, 2026, and a capture of the game’s page on throwingwood.com on December 8.
  - id: version-3-2-0
    title: 'Version 3.2.0, on engine 3.2'
    caption: 'Five of the pictures the Playdate games site keeps of version 3.2.0, build 31, at twice the Playdate’s size, published with the download on December 18, 2026, and the game’s entry on What’s new at throwingwood.com as it read on December 22.'
  - id: version-4-0-0
    title: 'Version 4.0.0, on engine 4.3'
    caption: 'Two of the nine pictures the Playdate games site keeps of version 4.0.0, build 32, at twice the Playdate’s size, published with the download on December 28, 2026; the game’s entry on What’s new at throwingwood.com as it read on December 29; a chart from the post Jamie wrote on December 28; and a timing run kept in the game’s repository.'
artifacts:
  - file: rc-title.png
    bundle: release-candidate
    title: The title
    caption: VS PLAYDATE, PASS + PLAY, PRACTICE and PLAYERS, and a line for anyone new pointing at HOW TO PLAY.
    date: '2026-11-15'
  - file: gameplay.gif
    bundle: release-candidate
    title: Two dozen seconds of play
    caption: 'In order: the title, the first card of HOW TO PLAY, the hand-off before a match, a baton wound up on the crank and stopped at 3 o’clock for TOK!, two field kubbs taken with one baton for KLAK!, a drilled kubb with a tap of spin rolling to rest by its circle, a shot at the king, and the winner card.'
    date: '2026-11-15'
  - file: rc-how-to-play.png
    bundle: release-candidate
    title: HOW TO PLAY
    caption: The first of six cards on the rules for someone who has never played, from the pitch to the king. The last one leads into HOW TO THROW.
    date: '2026-11-15'
  - file: rc-how-to-throw.png
    bundle: release-candidate
    title: HOW TO THROW
    caption: 'The second of eight steps, played on the practice pitch with the real crank: the circle already sits on a kubb, so wind back into the left mark, flick, and stop at 3.'
    date: '2026-11-15'
  - file: rc-aim.png
    bundle: release-candidate
    title: The crank as a clock
    caption: The dial bottom right is the crank. The marks on it are this throw’s targets, the backswing on the left and the stop on the right, and they move when the circle or the thrower does.
    date: '2026-11-15'
  - file: rc-plan-view.png
    bundle: release-candidate
    title: Planning with B
    caption: While B is held the camera swings out over the thrower’s shoulder to show the arc, and the d-pad changes it. Let go and it swings back.
    date: '2026-11-15'
  - file: rc-verdicts.png
    bundle: release-candidate
    title: The verdicts
    caption: 'After a throw, a word each for the power, the release and the steadiness of the flick: ON, ON, STEADY, and one base kubb down.'
    date: '2026-11-15'
  - file: rc-two-at-once.png
    bundle: release-candidate
    title: Two at once
    caption: KLAK! as one baton takes two field kubbs standing side by side.
    date: '2026-11-15'
  - file: rc-drill.png
    bundle: release-candidate
    title: A drilled kubb
    caption: Kubbs are thrown back in nose down and spinning, the way drillers throw them. This one came to rest 12 centimeters from its circle.
    date: '2026-11-15'
  - file: rc-playdate-turn.png
    bundle: release-candidate
    title: The Playdate’s turn
    caption: In VS PLAYDATE the computer throws the same way a player does, and its arm swings on the dial while WATCH is up.
    date: '2026-11-15'
  - file: rc-wind.png
    bundle: release-candidate
    title: Wind
    caption: An arrow on the minimap and its speed in meters a second. Wind pushes batons and kubbs while they are in the air.
    date: '2026-11-15'
  - file: rc-kubb-set.png
    bundle: release-candidate
    title: A painted set
    caption: The USA set up close. Only the heads and the king’s crown are painted, so a far kubb reads the same in any set.
    date: '2026-11-15'
  - file: rc-practice.png
    bundle: release-candidate
    title: Practice
    caption: Seven drills, from 8 METERS to THE WALL, each with its best, its last ten runs and its hit rate, for whoever is practising.
    date: '2026-11-15'
  - file: rc-teams.png
    bundle: release-candidate
    title: Teams
    caption: Up to six a side, from saved players or guests, and the order they throw in.
    date: '2026-11-15'
  - file: rc-player.png
    bundle: release-candidate
    title: A player
    caption: Each saved player keeps a Throw level, Beginner, Club or Pro, and their own games and drill bests.
    date: '2026-11-15'
  - file: rc-hand-off.png
    bundle: release-candidate
    title: The hand-off
    caption: Who takes the Playdate next, what the other team just took, and the kubbs to throw in before six batons.
    date: '2026-11-15'
  - file: rc-winner.png
    bundle: release-candidate
    title: The Playdate wins
    caption: The end of a test match against the computer, fifteen turns long. Every finished game is saved as a score sheet.
    date: '2026-11-15'
  - file: releases.md
    bundle: release-notes
    title: Releases
    caption: Each version with its build number, its date and what it changed, from 0.1.0 on November 14, 2026 to 0.9.7 on November 18, and why saves started fresh when the bundle id moved to the game’s own domain.
    date: '2026-11-18'
    source: https://github.com/jthingelstad/playdate-kubb/blob/main/docs/notes/releases.md
  - file: real-games-before.txt
    bundle: real-games
    title: The first count
    caption: Before anything was changed. With a field kubb standing, tournament players took two with one baton 16.0 percent of the time and three or more 10.0 percent; the computer 6.8 and 0.4. Its games ran 21.9 turns to their 8.9, and it toppled the king with 46 percent of its shots to their 84.
    date: '2026-11-16'
  - file: real-games-after.txt
    bundle: real-games
    title: The count after the tight groups
    caption: The same 150 recorded games beside 150 new matches, once the computer drilled its kubbs beside one another and threw down the line of them. Two with one baton 18.4 percent, three or more 3.4, the field cleared in 69.6 percent of turns where it had been 46, and 14.6 turns a game. Kubbs thrown a second time are still 0.4 percent to the tournaments’ 14.1.
    date: '2026-11-16'
  - file: real-games-evening.txt
    bundle: real-games
    title: The count that evening
    caption: The same count after a drilled kubb became a real body in the physics, nine fixes to the physics, and the aim through half a kubb’s height. Batons at field kubbs miss 14.2 percent of the time, fewer than the tournaments’ 24.7, and the king falls to 95 of 100 shots. But two with one baton is 12.3 percent, three or more 1.2, and a game runs 19.6 turns to the tournaments’ 8.9.
    date: '2026-11-16'
  - file: physics-real-games.png
    bundle: real-games
    title: The three counts side by side
    caption: Tournament play in blue, the first count in gray and the evening’s count in orange, from the first count and the count that evening.
    date: '2026-11-16'
  - file: real-games-night.txt
    bundle: real-games
    title: The count after the night’s fixes
    caption: The same count on November 17, once the physics fixes below had gone in. A game runs 19.1 turns, the king falls to 96.6 shots in 100, and batons at field kubbs miss 17.9 percent of the time. Two with one baton is 6.3 percent to the tournaments’ 16.0, and three or more 0.2 to their 10.0.
    date: '2026-11-17'
  - file: physics-real-games-night.png
    bundle: real-games
    title: The evening and the night, side by side
    caption: Tournament play in blue, the evening’s count in gray and the count after the night’s fixes in orange. Misses moved toward the tournaments; batons that take two or more moved away from them.
    date: '2026-11-17'
  - file: replay-embed.png
    bundle: a-missed-kubb
    title: The match, replayed
    caption: The match a tester reported, playing in the web version’s embed. Every throw is played again from the actions the players sent, and all 110 of them matched the checks the players’ own browsers had recorded. HELICOPTER is a baton thrown side-on, which does not count.
    date: '2026-11-16'
  - file: physics-pinned-case.png
    bundle: a-missed-kubb
    title: Why two perfect throws missed
    caption: The game planned each throw so the baton’s center would arrive at the kubb’s foot. A baton turning end over end can then come down on its end about 30 centimeters short and vault over a kubb 15 centimeters tall. It is now aimed through the kubb at half its height. The throw is kept as a test, so the miss cannot come back unnoticed.
    date: '2026-11-16'
  - file: physics-aim.png
    bundle: a-missed-kubb
    title: A perfect throw, before and after
    caption: The share of perfect throws that toppled a lone kubb on grass. At 5.27 meters, the distance of the throws in the report, it went from 80 to 100 percent; from the baseline at 8 meters, from 80 to 98.
    date: '2026-11-16'
  - file: replay-card.png
    bundle: a-missed-kubb
    title: The share card
    caption: The picture the web version makes for a kept match, for links shared in messages and posts. Its replay is kept until November 17, 2027.
    date: '2026-11-16'
  - file: physics-fuzz.png
    bundle: three-checks
    title: What the fuzzer finds
    caption: Thousands of random throws at random layouts, each checked against rules any physics has to keep. The largest finding is a baton sinking into a kubb or the king, in nearly 5 throws of 100, up to 66 millimeters into the king. No throw ever produced a bad number, and the planned clean throw hit its kubb in 787 of 788 tries at 5.27 and 8 meters.
    date: '2026-11-16'
  - file: physics-fuzz.txt
    bundle: three-checks
    title: The fuzzer’s report
    caption: The first part of each run’s report, grass, sand and snow. Every cluster of failures names a throw that repeats it exactly.
    date: '2026-11-16'
  - file: physics-landing.png
    bundle: three-checks
    title: A baton landing, against MuJoCo
    caption: MuJoCo is a physics engine built for research and robotics. The same baton dropped on grass at the same angle keeps about three quarters of its speed along the ground in the game, and about four tenths in MuJoCo. Plain Coulomb friction predicts about half. The game is missing friction in part of each impact.
    date: '2026-11-16'
  - file: mujoco-report.md
    bundle: three-checks
    title: The MuJoCo comparison
    caption: Every case run in both engines, 1,063 in all, with the 1,039 where MuJoCo agrees with itself ranked by how far the game strays from it. Cells read the game, then MuJoCo, then the game as played on its textured turf.
    date: '2026-11-16'
  - file: physics-drill-spin.png
    bundle: three-checks
    title: A drilled kubb, by taps of spin
    caption: How far a drilled kubb runs on after it lands, and how far it rolls sideways, for each tap of spin. One tap lets the air turn the kubb; more spin holds it steady like a gyroscope. On grass the game’s drills run on 54 to 91 centimeters on average; in the videos measured for this, real ones stop within about 30.
    date: '2026-11-16'
  - file: real-clips.json
    bundle: three-checks
    title: Real throws, measured from video
    caption: 22 throws from six public Kubb videos, each measured frame by frame and linked to its moment in the video. Fourteen drilled kubbs, five batons and three chains of falling kubbs, with how each landed, bounced and came to rest.
    date: '2026-11-16'
  - file: physics-drill-run-on.png
    bundle: night-fixes
    title: A drilled kubb, against real drills
    caption: How far a drilled kubb runs on over grass after it first touches, against 119 drills measured from public tournament video. With friction in the bounce the game’s median went from 88 to 68 centimeters, and the drills that stop within 30 centimeters from 4 in 100 to 19. Real ones run on a median of 22.
    date: '2026-11-17'
  - file: physics-row.png
    bundle: night-fixes
    title: One baton into a row of touching kubbs
    caption: The friction took the row of four from 16 hits in 100 felling all of it to none, because the push stopped at the second kubb. Letting the bounce carry along the row brought it to 35, inside what the video shows. On the same 60 throws MuJoCo fells one or more every time, and so does the game again.
    date: '2026-11-17'
  - file: physics-mjref.png
    bundle: night-fixes
    title: MuJoCo, before and after
    caption: How far the game strays from MuJoCo for each kind of case, before the friction in the bounce and after the night’s last fix. A baton at the king went from 0.158 to 0.029. A dropped kubb is the one that moved away, 0.083 to 0.104, because it now bounces a little more than MuJoCo’s, which does not bounce at all. A baton’s flight, fixed earlier that night, went from 0.54 at most to 0.05.
    date: '2026-11-17'
  - file: physics-fuzz-now.png
    bundle: night-fixes
    title: The fuzzer, after
    caption: The fuzzer on the game’s main branch on November 17, against its evening run. A baton sinking into a kubb or the king fell from 4.75 throws in 100 to 0.71, once a baton lying along a face or edge met it along its length. A piece that never rests fell from 1.19 to 0.19, once a kubb lying on another could sleep. The two step rates now disagree a little more often.
    date: '2026-11-17'
  - file: physics-device.png
    bundle: night-fixes
    title: Frames a second on the Playdate
    caption: The game’s own bench on a Playdate, before the friction and the row fix and after them. Aiming 28.5 frames a second, a baton in flight 26.8 and the impact 31.4, the same as before or a little faster. The physics took 3.82 milliseconds a step over the bench’s match, from 3.84.
    date: '2026-11-17'
  - file: device-short-aim.png
    bundle: on-the-device
    title: Aiming at a kubb a step away
    caption: How long the game takes to update a frame while the d-pad moves the circle onto a kubb 1 meter away. Working the plan out every other frame and engine 0.8.2’s faster plan together took it from 24.6 milliseconds to 12.4, about what aiming costs at 6 meters.
    date: '2026-11-20'
    source: https://github.com/jthingelstad/playdate-kubb/pull/157
  - file: wind-up.png
    bundle: the-throw
    title: The wind-up
    caption: The crank turned back past the bottom of its turn. The dial shows the arm, the dark arc is the backswing, and the five kubbs on the far baseline wait.
    date: '2026-11-13'
  - file: baton-in-flight.png
    bundle: the-throw
    title: A baton in flight
    caption: Thrown at full power with 35 degrees of loft. The camera follows the baton down the pitch, and the small map in the corner shows the whole of it.
    date: '2026-11-13'
  - file: the-hit.png
    bundle: the-throw
    title: The hit
    caption: A baton coming off a base kubb, which has started to tip. The game slows down around a hit so it can be watched.
    date: '2026-11-13'
  - file: three-kubbs.png
    bundle: the-throw
    title: Three kubbs and one baton
    caption: A low baton into three field kubbs standing together. Every piece is a solid body, so what falls is worked out, not chosen.
    date: '2026-11-13'
  - file: hand-off.png
    bundle: a-match
    title: The hand-off
    caption: The card between turns. Team A opens with two batons, Team B answers with four, and every turn after that has six.
    date: '2026-11-13'
  - file: team-b-view.png
    bundle: a-match
    title: Team B’s turn
    caption: The pitch turned around for the other team, with one kubb to toss back before the batons. Whoever is throwing always throws up the screen.
    date: '2026-11-13'
  - file: mid-turn.png
    bundle: a-match
    title: Mid-turn
    caption: Team A’s second baton of six. The field kubb the first baton knocked down, and that baton, stay where they fell until the turn is over.
    date: '2026-11-13'
  - file: winner.png
    bundle: a-match
    title: The king is down
    caption: The end of a match the game played against itself as a test, five turns long.
    date: '2026-11-13'
  - file: first-match.txt
    bundle: a-match
    title: The first match
    caption: The game file from the first match played on a Playdate, on November 13, 2026, in Planet Kubb Notation. Six turns in seven minutes, and it ended when Team B resigned.
    date: '2026-11-13'
  - file: design-brief.md
    bundle: the-brief
    title: The design brief
    caption: 'Written for the design session: the game in one paragraph, the Playdate’s limits (400 by 240 pixels, black and white, about 8 milliseconds to draw a frame), what was wrong with each screen, and what to bring back. It names eleven captures of the game as it was; the ones not already shown above are in this bundle.'
    date: '2026-11-13'
  - file: before-title.png
    bundle: the-brief
    title: The title, before
    caption: The name in the system font, a two-line menu of Match and Practice pitch, and a rectangle, a circle and a triangle holding places. The brief called it a placeholder.
    date: '2026-11-13'
  - file: before-aim.png
    bundle: the-brief
    title: Aiming, before
    caption: Five base kubbs on the far baseline, the swing dial in the middle of the pitch with its prompt over it, and the loft at 35 degrees.
    date: '2026-11-13'
  - file: before-king.png
    bundle: the-brief
    title: The king, before
    caption: A baton gone past the king at 27 percent. The crown reads, and the shading is one flat pattern.
    date: '2026-11-13'
  - file: before-drill-aim.png
    bundle: the-brief
    title: Throwing a kubb, before
    caption: 'Aiming a kubb back across the pitch: a landing marker on the grass, a grey power band on the dial, and a note in the corner that the cut curls right.'
    date: '2026-11-13'
  - file: before-drill-result.png
    bundle: the-brief
    title: Where it landed, before
    caption: A thrown kubb at rest beside its marker, ON at 59 percent, under a line of debugging numbers across the top of the screen.
    date: '2026-11-13'
  - file: woodcut-style-sheet.png
    bundle: woodcut
    title: The style sheet
    caption: White is live wood, grey is wood that is down, and black is outline, shadow and anything spent. Kubbs, the king and batons at near, middle and far sizes, the line weights, grass tufts and stakes, and the rules for type and labels.
    date: '2026-11-13'
  - file: woodcut-hud.png
    bundle: woodcut
    title: The HUD layout
    caption: A black rail along the top, three plaques along the bottom and nothing in the middle, with the place of each piece in screen pixels. The minimap sits bottom left and the swing gauge bottom right, beside the crank.
    date: '2026-11-13'
  - file: woodcut-hit-effects.png
    bundle: woodcut
    title: Hit effects
    caption: 'Flash, burst and break-up for each kind of hit: TOK! for one kubb, KLAK and KLAK! for two with one baton, and KING!, where the whole screen inverts for the flash and the burst wears a crown.'
    date: '2026-11-13'
  - file: woodcut-spec.md
    bundle: woodcut
    title: The written spec
    caption: 'The look in words, to build from: the tones, line weights and pieces, every HUD position, the frames of each hit, the type, the drawing budget for each frame, the launcher, and the details still open. The SVG sources it mentions are not published here. Taken out: one sentence quoting Jamie’s approval.'
    date: '2026-11-13'
  - file: woodcut-title.png
    bundle: woodcut-screens
    title: The title
    caption: The KUBB wordmark, its last B knocked over by a baton, above THROWING WOOD on a strip of grass. VS PLAYDATE and GAMES on the menu were for a computer opponent and saved games, which were still to come that day.
    date: '2026-11-13'
  - file: woodcut-aim.png
    bundle: woodcut-screens
    title: Aiming
    caption: The king on the centerline, five base kubbs on the far baseline, the rough past the lines, and WIND BACK over the gauge. Pips on the rail count the batons.
    date: '2026-11-13'
  - file: woodcut-flick.png
    bundle: woodcut-screens
    title: The flick
    caption: The same view with the arm wound back, and the flag turned black for FLICK!
    date: '2026-11-13'
  - file: woodcut-flight.png
    bundle: woodcut-screens
    title: In flight
    caption: A baton in the air, white with two black bands and three speed lines behind it, thrown at full power.
    date: '2026-11-13'
  - file: woodcut-hit.png
    bundle: woodcut-screens
    title: The hit
    caption: TOK! as a baton tips a base kubb, with chips flying off the burst.
    date: '2026-11-13'
  - file: woodcut-king.png
    bundle: woodcut-screens
    title: The king
    caption: A baton gone past at 27 percent, and the flag says KING STANDS. The crown has four points, a black collar, a ring and one diamond.
    date: '2026-11-13'
  - file: woodcut-mid-turn.png
    bundle: woodcut-screens
    title: Mid-turn
    caption: Two field kubbs standing, one grey and down, and two black batons already thrown, so what is left to hit reads at a glance.
    date: '2026-11-13'
  - file: woodcut-drill-aim.png
    bundle: woodcut-screens
    title: Throwing a kubb
    caption: The kubb in the hand at the bottom, the landing marker out on the pitch, the grey band on the gauge, and CUT RIGHT while a button is held.
    date: '2026-11-13'
  - file: woodcut-drill-result.png
    bundle: woodcut-screens
    title: Where it landed
    caption: 'The callout after a thrown kubb stops: ON, 17 centimeters from the mark, between SHORT and LONG.'
    date: '2026-11-13'
  - file: woodcut-hand-off.png
    bundle: woodcut-screens
    title: The hand-off
    caption: PASS THE PLAYDATE TO BIRCH, what ASH just took, and what BIRCH throws next, three kubbs in and then six batons, beside a map of the pitch.
    date: '2026-11-13'
  - file: woodcut-winner.png
    bundle: woodcut-screens
    title: The winner
    caption: ASH WINS, with the turns, the minutes and the hit rate, and a broken king in a burst. Its SAVED TO GAMES line was for saved games, which were still to come that day.
    date: '2026-11-13'
  - file: sketch-raising.png
    bundle: later-screens
    title: Raising a kubb
    caption: Choosing which end of a fallen field kubb to lift, and where it will stand.
    date: '2026-11-13'
  - file: sketch-punishment-kubb.png
    bundle: later-screens
    title: The punishment kubb
    caption: Placing a kubb from above, with grey circles around the stakes where it may not go.
    date: '2026-11-13'
  - file: sketch-names.png
    bundle: later-screens
    title: Naming the teams
    caption: A team’s name, up to ten letters, typed on the Playdate’s own keyboard, and the id it will have in the game file.
    date: '2026-11-13'
  - file: sketch-games.png
    bundle: later-screens
    title: Saved games
    caption: Finished games in a list, with who won, how many turns and how long, and a scoresheet a button away.
    date: '2026-11-13'
  - file: sketch-drills.png
    bundle: later-screens
    title: Practice drills
    caption: Five drills, 8 METERS first, with the best score, the last ten runs and the hit rate.
    date: '2026-11-13'
  - file: woodcut-launcher.png
    bundle: launcher
    title: Card, icon and launch image
    caption: The card at 350 by 155 with the title’s wordmark, whose last B tips over while the card is highlighted; the 32 by 32 icon, the king alone; and the launch image, the title without its menu. All pure black and white.
    date: '2026-11-13'
  - file: releases-1.1.1.md
    bundle: version-1
    title: 'Releases, to 1.1.1'
    caption: Each version with its build number, its date and what it changed, from 0.1.0 on November 14, 2026, to 1.1.1, build 19, on November 27, “the build for the Catalog application”.
    date: '2026-11-27'
    source: https://github.com/jthingelstad/playdate-kubb/blob/v1.1.1/docs/notes/releases.md
  - file: playdate-games-page.png
    bundle: version-1
    title: The game’s page on Playdate Games
    caption: 'The top of the page: “In development”, the title card, and “A game of Kubb for the Playdate. The crank is the throwing arm.” See it play begins under it, with the game’s How to play card for the pitch.'
    date: '2026-12-01'
    source: https://playdate.thingelstad.xyz/throwing-wood/
  - file: releases-1.7.1.md
    bundle: version-1-7-1
    title: 'Releases, to 1.7.1'
    caption: Each version with its build number and what it changed, to 1.7.1, build 27, on December 6, 2026, “the first release since 1.1.1, carrying 1.2.0 to 1.7.0”. Builds 20 to 26 are each marked “not yet released”.
    date: '2026-12-06'
    source: https://github.com/jthingelstad/playdate-kubb/blob/1517eb3524b6a72387d417a9c37ed9ea71a0d080/docs/notes/releases.md
  - file: crank-to-throw.png
    bundle: version-1-7-1
    title: Crank to throw
    caption: 'The “Crank to throw” part of the Playdate page on throwingwood.com: “The crank is your arm, and the throw is all timing.” Three numbered steps follow, wind it back, start the swing with the d-pad, A or B, and press again as the arm crosses the solid mark, over a table of the controls before the throw.'
    date: '2026-12-08'
    source: https://throwingwood.com/playdate/#crank
  - file: 3.2.0-title.png
    bundle: version-3-2-0
    title: 'The title, with a new logo'
    caption: 'The title of 3.2.0. THROWING WOOD is lettered in white between a king in a crown and two kubbs with faces. Under it are VS PLAYDATE, picked out in a white box, PASS + PLAY, PRACTICE and PLAYERS. 3.2.0 (3.2.0) is in the top corner and Ⓐ START at the foot.'
    date: '2026-12-18'
    source: https://github.com/jthingelstad/playdate.thingelstad.xyz/blob/be471b3/public/throwing-wood/screens/3.2.0/title.png
  - file: 3.2.0-wind-up.png
    bundle: version-3-2-0
    title: 'Press on the mark'
    caption: 'Practice, with five base kubbs along the far line and BASE 5 at the top. A dashed line runs from the thrower to a ring at the middle kubb, a meter stands at the right edge with an arrow beside it, and a label reads PRESS ON THE MARK!. A small plan of the pitch is at the lower left.'
    date: '2026-12-18'
    source: https://github.com/jthingelstad/playdate.thingelstad.xyz/blob/be471b3/public/throwing-wood/screens/3.2.0/wind-up.png
  - file: 3.2.0-hit.png
    bundle: version-3-2-0
    title: 'TOK!'
    caption: 'The baton of a practice throw in SLOW MOTION, seen from the side as it comes down short of a base kubb at the far right, under a black burst that reads TOK!.'
    date: '2026-12-18'
    source: https://github.com/jthingelstad/playdate.thingelstad.xyz/blob/be471b3/public/throwing-wood/screens/3.2.0/hit.png
  - file: 3.2.0-result.png
    bundle: version-3-2-0
    title: 'How the throw went'
    caption: 'After a throw in practice. One kubb lies on the grass, three still stand along the line where the baton has come to rest, and the count at the top reads BASE 4. A tag says 1 DOWN, and a strip along the foot grades the throw in four parts: POWER ON, ON TIME, STEADY and STRAIGHT.'
    date: '2026-12-18'
    source: https://github.com/jthingelstad/playdate.thingelstad.xyz/blob/be471b3/public/throwing-wood/screens/3.2.0/result.png
  - file: 3.2.0-hand-off.png
    bundle: version-3-2-0
    title: 'Pass the Playdate to Team B'
    caption: 'The card between turns in pass and play, white on black: PASS THE PLAYDATE TO TEAM B. TEAM A JUST TOOK 2 BASE, and under YOU THROW it counts 2 KUBBS IN, THEN 4 BATONS. A plan of the pitch at the right marks two of Team B’s five base kubbs as gone, and the foot reads Ⓐ READY and TURN 2 · YOUR BASE 3 · THEIRS 5.'
    date: '2026-12-18'
    source: https://github.com/jthingelstad/playdate.thingelstad.xyz/blob/be471b3/public/throwing-wood/screens/3.2.0/hand-off.png
  - file: whats-new-3.2.0.png
    bundle: version-3-2-0
    title: 'What’s new in 3.2.0'
    caption: 'The game’s entry on What’s new at throwingwood.com, as it read on December 22, 2026: Playdate 3.2.0, build 31, engine 3.2.0. Four lines follow. A 1.7.1 match has to be finished before updating, Easy slows the swing and the game says how the power and timing went, pass and play shows who throws next, and the Playdate keeps responding while it looks for room to stand up kubbs that land close together.'
    date: '2026-12-22'
    source: https://throwingwood.com/changelog/#playdate-3.2.0
  - file: 4.0.0-baseball.png
    bundle: version-4-0-0
    title: 'Baseball Kubb, bottom of the first'
    caption: 'Baseball Kubb against the Playdate. A scoreboard at the top left reads PLAYDATE 1 and YOU 0, over BOTTOM 1ST and three empty boxes, and the bar across the top reads YOU, BATONS with six marks, and FIELD 1 · BASE 5. The aim circle sits on the dashed line beside the words WIND BACK, with the meter at the right and a plan of the pitch at the lower left.'
    date: '2026-12-28'
    source: https://github.com/jthingelstad/playdate.thingelstad.xyz/blob/d152af7/public/throwing-wood/screens/4.0.0/baseball.png
  - file: 4.0.0-drill.png
    bundle: version-4-0-0
    title: 'Where a drilled kubb will land'
    caption: 'Team B throws a kubb in from 4.5 meters, as the bar across the top says. The kubb is in the air at the upper right, and on the dashed line an oval with a black dot marks where it will land, with a dotted line running from it back to the thrower. The king stands at the left, and five kubbs line the far baseline.'
    date: '2026-12-28'
    source: https://github.com/jthingelstad/playdate.thingelstad.xyz/blob/d152af7/public/throwing-wood/screens/4.0.0/drill.png
  - file: whats-new-4.0.0.png
    bundle: version-4-0-0
    title: 'What’s new in 4.0.0'
    caption: 'The game’s entry on What’s new at throwingwood.com, as it read on December 29, 2026: Playdate 4.0.0, build 32, engine 4.3.4. Four lines follow. A 3.2.0 match has to be finished before updating, the game plays Baseball Kubb against the Playdate for 6 to 9 innings and can turn on Stacking, throws run smoother with no long pause at the end, and a dot shows where a drilled kubb will land.'
    date: '2026-12-29'
    source: https://throwingwood.com/changelog/#playdate-4.0.0
  - file: 4.0.0-throw-times.png
    bundle: version-4-0-0
    title: 'Throws finish in 2 to 3 seconds'
    caption: 'A chart from Jamie’s post of December 28, 2026, headed “Throws on the Playdate now finish in 2 to 3 seconds.” Five pairs of bars give the seconds from letting go to every piece at rest, on the December 17 build and on the new engine with its physics in C: a kubb cluster at 5 meters, 10.0 to 2.4; a cluster at 1 meter, 10.0 to 2.1; a drive at 1.5 meters, 12.9 to 2.9; a baseline kubb at 8 meters, 4.0 to 2.1; and a drilled kubb, 9.4 to 2.4. The foot says each was measured on a Playdate and is the median of five runs of the same throw.'
    date: '2026-12-28'
    source: https://www.thingelstad.com/2026/12/28/optimizing-throwing-woods-kubb-engine.html
  - file: 4.0.0-perfbench.txt
    bundle: version-4-0-0
    title: 'The timing run of build 32'
    caption: 'What the game’s own benchmark printed at 11:07 on December 28, 2026, for version 4.0.0, build 32, on engine 4.3.4. Four throws are stepped in Lua and then in C, and each comes out the same: over all 1,863 steps a step of physics took 17.59 ms in Lua and 2.11 in C. Five throws are then played through the game five times each, and their medians come to rest in 1.86 to 2.57 seconds. Memory after a full collection is 2,345 KB.'
    date: '2026-12-28'
    source: https://github.com/jthingelstad/throwingwood-playdate/blob/876aee7/telemetry/2026-12-28/bench/perf-c-4.0.0-build32.txt
---

Kubb: Throwing Wood is a game of [Kubb](/things/planet-kubb/) for the [Playdate](https://play.date/), the small yellow handheld with a crank on its side. The crank is the throwing arm, read as a clock. Pulled back up the left side it sets the power, about 4 meters at 9 o’clock and 8 at 10; swung forward, where it stops sets the arc, 3 o’clock for a base kubb and half past 3 for the king. The d-pad moves a target circle over the far half, A and the d-pad walk the thrower, and B plans the arc and a baton’s tilt or a drilled kubb’s spin. A player who never touches A or B can just point and throw.

The pitch is five meters by eight, drawn in the Playdate’s black and white from behind the thrower. Batons, kubbs, the king and the six corner and midline stakes are solid bodies, so a baton tumbles, skids, glances off a stake, and knocks a kubb into its neighbour. A baton thrown side-on is a helicopter, and it does not count.

A match is played to the U.S. Championship rules with a 2-4-6 opening: kubbs tossed back in, field kubbs before base kubbs, the advantage line, and the king last. It is played against the Playdate, which throws the same way and shows its swing on the clock, or by two teams of one to six passing one Playdate. Saved players each keep a Throw level (Beginner, Club or Pro) and a history, and Practice has seven drills, from 8 METERS to THE WALL. Each finished match is saved as a game file in [Planet Kubb Notation](/things/planet-kubb-score/).

Jamie began it on November 13, 2026. Claude writes the code, in Lua, and Jamie plays each build on his Playdate and says what is wrong with it. On November 14 a first test build went out for friends to sideload, from [its page on playdate.thingelstad.xyz](https://playdate.thingelstad.xyz/throwing-wood/), and after a play test the next day the throw was rebuilt as the clock. Version 0.9.5, also on November 15, is the release candidate for 1.0.0, with HOW TO PLAY and HOW TO THROW to teach a new player. It is not released for the Playdate. [The game on the web](/things/kubb-throwing-wood-web/), the same game in a browser, has been live since November 15, at [throwingwood.com](https://throwingwood.com/) since November 17.

The game’s rules, physics, throw and computer thrower were its core, written for the Playdate. On November 17 the core came out of it as [the Kubb Engine](/things/kubb-engine/), which the web game and [the iPhone game](/things/kubb-throwing-wood-iphone/) run too. The Playdate game now carries a copy of the engine’s core from a tagged release and never edits it. The work of November 16 and 17 on the computer’s throwing and the physics is told on [the engine’s page](/things/kubb-engine/). Its counts, charts and reports were first collected here, and they stay here, from [the real games](#artifacts-real-games) to [what the fixes did](#artifacts-night-fixes).

One of them is a tester’s report from inside the web version on November 16: six batons at one field kubb, and every one missed. A match there is kept as the actions its players sent, so this one could be [replayed](#artifact-replay-embed.png) exactly. The match is kept as a replay until November 17, 2027, and it is the one in [the web game’s gadget](/things/kubb-throwing-wood-web/#gadget). The same day both versions began showing their version and build number on the title screen, so a report says which build it came from.

[The release notes](#artifact-releases.md) keep each version. Version 0.9.6, on November 17, is the physics release: throws come down where they are aimed, a drilled kubb runs on less, a row of touching kubbs falls as a row, and pieces come to rest. The same day its bundle id moved to the game’s own domain, `com.throwingwood.playdate`, so a Playdate that had an earlier build starts fresh. Version 0.9.7, on November 18, carries engine 0.5.1: batons turn over less, Club and Pro aim for a half turn and add spin to their drills, slow impacts can move fallen wood, and open practice keeps six batons on the pitch. It is the build on the game’s page for sideloading.

On November 19 Jamie wrote down what one player had found: “a playdate user was super confused because he was turning the crank opposite of the direction I thought made sense. He says even though he knows it now it is still backward to him. That feels like a left - right hand pref for playdate crank.” ([the game’s design notes](https://github.com/jthingelstad/playdate-kubb/blob/main/docs/DESIGN.md)). So the crank’s direction is now a setting, a choice in the System Menu on every screen with a throw, and a player who turns the crank forward three times without a throw is told how to flip it. It is in the game’s code, not yet in a release.

On November 20 its main branch moved twice. Version 0.9.8 carries engine core 0.8.2, with the low, firm throw at a kubb a step away, and the title shows the game’s version and the engine’s, 0.9.8 (0.8.2). A check run on a Playdate before and after found that the short throw’s plan had grown from about 2 milliseconds to about 25. With engine 0.8.2, and the plan worked out every other frame while the circle moves, [aiming at a kubb a step away](#artifact-device-short-aim.png) now costs about what it costs at 6 meters. The raise view gained REST OF GAME, which raises every kubb for the rest of the match. Crank traces are recorded only when a debug file is on the Playdate. And the kubb set is gone from the Playdate: a set is a look for colour screens. Version 0.10.0, build 10, carries engine core 0.9.0. VS PLAYDATE has a COMPUTER row in its match options, with B held a tap of the d-pad moves the arc, tilt or spin one tick and a hold slides it, and a kubb’s spin is kept for the turn. Neither is a test build on the game’s page yet; that is still 0.9.7. The same afternoon the game’s page on throwingwood.com, [/playdate/](/things/kubb-throwing-wood-web/#artifact-playdate-page.png), came to carry its reel and the download of 0.9.7 with the steps to sideload it, from the files on playdate.thingelstad.xyz.

Version 1.0.0, build 17, was tagged on November 22 on the engine’s core 1.0.0 ([the pull request](https://github.com/jthingelstad/playdate-kubb/pull/165)). It has the drive, a low hard baton into a close group of kubbs, Kid matches with three base kubbs and a closer line to throw from, and made-up names for players. Version 1.1.0, build 18, on November 26, on engine 1.4.0, was the first build offered for download since 0.9.7 ([the pull request](https://github.com/jthingelstad/playdate-kubb/pull/169)). Each person throws on EASY, STANDARD or HARD, the throw to go decides who throws first, the view stays at the player’s own end while the Playdate throws, and lying kubbs are raised in any order. On November 27 Jamie sent the game to Panic for the Playdate Catalog as version 1.1.1, build 19, on engine 1.4.1 ([his post](https://www.thingelstad.com/2026/11/27/i-submitted-kubb-throwing-wood.html)), and the same build became the download on [the game’s page](#artifact-playdate-games-page.png). [The release notes at that tag](#artifact-releases-1.1.1.md) keep every version.

Version 1.7.1, build 27, on engine 1.13.3, became the download on December 6, the first since 1.1.1. It carries everything from 1.2.0 to 1.7.0, and [the release notes](#artifact-releases-1.7.1.md) mark each of those “not yet released”. The throw is now a timed one: [wind the crank back, press to start the swing, and press again as the arm crosses the solid mark](#artifact-crank-to-throw.png) ([the pull request](https://github.com/jthingelstad/playdate-kubb/pull/195)). Against the Playdate no card waits for a press, and whose turn it is shows as a cue in the flag. The Playdate’s own throws are seen through the engine’s TV camera, from near, from the side or from the target, with one cut before the strike ([the pull request](https://github.com/jthingelstad/playdate-kubb/pull/196)). Since 1.5.0 the game plays on grass alone. Beside 1.7.0, version 1.7.1 skips drawing a frame of a flight whose picture has not changed, so busy throws settle 3 to 5% sooner ([the pull request](https://github.com/jthingelstad/playdate-kubb/pull/203)).

Version 3.2.0, build 31, on engine 3.2.0, became the download on December 18 ([the pull request](https://github.com/jthingelstad/playdate.thingelstad.xyz/pull/16)). It has [a new logo](#artifact-3.2.0-title.png). Easy slows the swing, [a strip grades each throw](#artifact-3.2.0-result.png) on power and timing, and in pass and play [the card between turns](#artifact-3.2.0-hand-off.png) says who throws next and what they throw. A match begun on 1.7.1 cannot be resumed on it ([What’s new](#artifact-whats-new-3.2.0.png)).

Version 4.0.0, build 32, on engine 4.3.4, became the download on December 28 ([the pull request](https://github.com/jthingelstad/playdate.thingelstad.xyz/pull/20)). It plays [Baseball Kubb against the Playdate](#artifact-4.0.0-baseball.png), for six to nine innings, and can turn on Kubb Stacking. The engine’s [physics in C](/things/kubb-engine/#artifacts-version-4-3) is compiled for the Playdate, with the Lua kept as a fallback, and [throws that took ten seconds to come to rest now take two or three](#artifact-4.0.0-throw-times.png); [the timing run](#artifact-4.0.0-perfbench.txt) puts a step of physics at 2.11 ms in C against 17.59 in Lua. [A dot](#artifact-4.0.0-drill.png) shows where a drilled kubb will land, and a match begun on 3.2.0 cannot be resumed ([What’s new](#artifact-whats-new-4.0.0.png)).

Why the Playdate came first, in Jamie’s words of November 25: “I’ve had a Playdate since it was released and I like the little devices unique crank and thought it would be a great way to throw a baton.” And: “Throwing Wood was actually first built on the Playdate and was the first platform it ran on! Only after that did I pull the Kubb Engine out and create versions for the Web and iPhone.” ([his post](https://www.thingelstad.com/2026/11/25/introducing-kubb-throwing-wood.html)).

On the first day, a design session gave it a look called [Woodcut](#artifacts-woodcut): three tones, hard shadows and a white pitch, with TOK, KLAK and KING bursting off the wood. Jamie approved it, and the game’s title, cards, launcher and pitch are drawn in it now.
