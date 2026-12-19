# Tester APKs

One APK covers 64-bit ARM and x86 Android 10+ devices. Use the SDK and JDK
in [Porting and testing](PORTING.md). Each package has its own device data.
Increasing the version code and signing with the same certificate lets an
update keep that data. Switching rows means a fresh install.

| Use | Package | Signing |
| --- | --- | --- |
| Development | `com.throwingwood.app.debug` | SDK debug certificate, loopback only |
| Private smoke test | `com.throwingwood.app.selfbuilt` | This machine's SDK debug certificate |
| GitHub Preview | `com.throwingwood.app.preview` | Dedicated Preview certificate |
| Google Play | `com.throwingwood.app` | Separate Play process |

Test and Preview use release libraries with debugging disabled. They talk
to the real services on a phone, including the normal anonymous action
counts. They do not request the Play beta bonus or include Firebase credentials.
Verified links and push notifications are outside this preview. On the
emulator the game selects loopback. Use offline play for installation checks.
Use the debug variant for the local HTTP and WebSocket integration suite.
