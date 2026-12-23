# Throwing Wood on Apple Vision Pro

> **Frozen (Jamie, 2026-12-21).** No further visionOS work and no visionOS builds: `scripts/testflight.sh --visionos` refuses, `--all` covers iOS and tvOS, and PR CI builds no
> `ThrowingWoodVision` target. The code stays as it is, unbuilt, so shared kit changes are not
> checked against it. Lifting the freeze is Jamie's call: revert the freeze PR and build the scheme once
> before anything else. This page describes the app as it was at the freeze.

The **ThrowingWoodVision** scheme in the iPhone Xcode project builds the headset app (visionOS 26, bundle
`com.throwingwood.app`, the same kit and the same engine as the iPhone). The game is the engine's session: every
rule, throw, raise, verdict and the computer's play come from the vendored kubb-engine through `PitchSession`. The
headset app draws it in RealityKit and turns a hand's pull, or three presses of the board's THROW, into the same
touch throw the iPhone's timed throw sends. Nothing in the app decides a rule or a throw.

