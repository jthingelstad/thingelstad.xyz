## Mac App Store

The `ThrowingWoodMac` scheme uses the iPhone and iPad target through Mac Catalyst
(macOS 26+), the same bundle ID and version, the same account and engine, and its
own sandbox and archive. It shares the Apple app's social switches and iOS online
version policy. Keep online compatibility in sync when scheduling separate releases.

- `scripts/mac-build.sh --check` builds the host Mac in Debug with an isolated ID.
  CI selects it for shared game changes and Mac inputs. No simulator is needed.
- `scripts/mac-build.sh --smoke` ad hoc signs that Debug build for local execution.
  Run in a desktop session. The local fixture checks email verification, the session,
  profile refresh, sign-out, a three-press practice throw and the menu. Window images
  are in `build/mac/screens/`. Debug uses loopback services and an in-memory account.
  For local play use the simulator server setup. The Debug scheme sets `SOCIAL` for local accounts and pitches.
- `scripts/mac-build.sh --archive` requires a clean checkout with full history.
  It builds Release for Intel and Apple silicon, verifies the app and writes an
  unsigned archive, ZIP and receipt under `build/mac-app-store/<commit>/`.
  This is build evidence only.
- From a logged-in Terminal on the signing Mac run `scripts/testflight.sh --mac`
  for **internal TestFlight only**. This uses the shared release suite, signs the
  Catalyst archive, checks its two architectures, version, engine, commit and
  entitlements, then uploads to the existing app. Use `--mac --archive-only` for
  a local signed archive with existing profiles. Mac stays separate from `--all`.
  Verify the build under macOS in TestFlight and confirm internal availability.

Click the pitch or press Space or Return for THROW, POWER and RELEASE. Drag or
use arrows to aim. W A S D move stance, and so does a sideways scroll (a trackpad's
two fingers, a mouse's tilt wheel, or shift and the wheel; the web's rule, the
window's width the whole line, an iPad with a trackpad too). R and F adjust arc,
Q and E adjust side.
Page Up and Page Down step targets. Space skips playback. V switches the spectator
camera and Esc opens the menu. Text fields use normal Mac editing.

The Game menu shows shortcuts for the current window. Command-comma opens
Settings, Command-P pauses or resumes and Command-K opens Controls & Timing.
The window remembers its size and position. Use View > Enter Full Screen or
the green window button. Leaving full screen restores the windowed frame.

On an extended controller, aim with the left stick and move stance with the right.
Bumpers step targets or switch home tabs. D-pad up selects arc, down selects
tilt or spin, and left or right adjusts it. Use the bottom button or right trigger
for all three throw presses. Start opens the menu. Move through buttons with the
D-pad or left stick, select with the bottom button and go back with the right
button. Controls & Timing offers an optional timing check for the current setup.

The Mac smoke check uses two launches, a Debug-only menu probe (which also sends
the sideways and shift-wheel scrolls through AppKit), a simulated controller and
loopback account fixtures. The full-screen transition needs an
active desktop. On hardware, check pointer feedback, a paired controller and a
round trip through full screen during a game.

Before distribution, confirm the Mac platform record, sandbox, associated domains,
push, provisioning and store products on the signing machine. Test a signed build for
persisted sign-in, pitch links and alerts, sandbox purchases and restore, location and
file access. Use the shared release suite on that commit. Verify the signed export and
App Store Connect processing separately. Submitting for review is a separate step.
