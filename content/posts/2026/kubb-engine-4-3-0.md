---
date: 2026-12-27
kind: milestone
title: 'Kubb Engine 4.3.0: a match on a server, and twelve on a pitch'
summary: 'Version 4.2.0 lets one session on a server play a whole match. Version 4.3.0, two hours later, lets a pitch play any mode.'
source: https://github.com/jthingelstad/kubb-engine/pull/240
things:
  - kubb-engine
artifacts:
  - file: kubb-engine/whats-new-december-27.png
    title: 'December 27, on What’s new'
    caption: 'Eight entries on What’s new at throwingwood.com, from Web 4.0.30 down to Engine 4.1.8, captured on December 29, 2026. Engine 4.1.8 says how batons and kubbs fly is now worked out in C, and Web 4.0.26 that the game works out each throw much faster. Web 4.0.27 gives a signed-in player a Backyard, a pitch with their name on it, with “Hide my Backyard” in Settings. Web 4.0.28 says games with other people now run on the pitch itself, not on one player’s phone. Web 4.0.30 says a pitch plays every kind of kubb, Baseball Kubb and Power Kubb take teams of up to six a side, and King Race and Kubb 99 take up to twelve players.'
    date: '2026-12-29'
    source: https://throwingwood.com/changelog/#web-4.0.30
  - file: kubb-engine/changelog-4.3.md
    title: 'What 4.1.4 to 4.3.4 changed'
    caption: 'Eleven entries cut from the engine’s changelog, from December 25 to December 27. Kubb 99 goes onto a shared pitch for one to eight people in 4.1.4, and teammates take turns drilling in 4.1.7. In 4.1.8 the world’s step is also there in C, made from the Lua, and whole throws run in about a tenth of the time, to the same last bit. In 4.2.0 a kubb sent to a player in Kubb 99 lands when it is due, every 5 seconds at first, and a match can run on a server. In 4.3.0 every mode takes up to twelve players on a pitch, a pitch plays any mode, and both sides throw to go after one count of 3, 2, 1. The last four entries take out memory and work, and none moves a golden hash.'
    date: '2026-12-27'
    source: https://github.com/jthingelstad/kubb-engine/blob/v4.3.4/CHANGELOG.md
---

The server’s session plays every computer and every landing and keeps the clock. A kubb sent in Kubb 99 lands when it is due, not after the player’s next baton.

With 4.3.0 a pitch takes teams of up to six a side in Baseball Kubb and Power Kubb and up to twelve lanes in Kubb 99 and King Race. Both sides throw to go after one count of 3, 2, 1.

![](whats-new-december-27.png)
