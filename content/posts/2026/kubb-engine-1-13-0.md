---
date: 2026-12-02
kind: milestone
title: 'Kubb Engine 1.13.0'
summary: 'The aim the game offers keeps the king out of a player’s line. A scripted new player lost 26 of 180 matches to an early king before it and none after.'
source: https://github.com/jthingelstad/kubb-engine/pull/125
things:
  - kubb-engine
  - kubb-throwing-wood-web
artifacts:
  - file: kubb-engine/spun-drill-1.12.0.png
    title: 'A spun drill, before and after 1.12.0'
    caption: 'How far to one side a drilled kubb thrown with spin comes to rest from its mark, the largest mean of any spin, in seven scenes, on engine 1.11.0 in blue and 1.12.0 in orange. Park falls from 11.6 centimeters to 3.5, Snow from 8.8 to 1.6 and Mars from 53.4 to 10.0. The Court’s 7.1 is its drill with no spin; every spun one there is within 6.'
    date: '2026-12-02'
    source: https://github.com/jthingelstad/kubb-engine/pull/124
  - file: kubb-engine/golden-hashes-1.13.0.json
    title: The golden matches of 1.13.0
    caption: 'The 34 golden matches of version 1.13.0, each with its name, its start, its turns, its winner and a hash after every action, 1,289 hashes in all. Court, Mars, Night and Beach have matches of their own, and one is a game kept in record mode.'
    date: '2026-12-02'
    source: https://github.com/jthingelstad/kubb-engine/blob/v1.13.0/tests/golden/hashes.json
  - file: kubb-engine/engine-1.13.0.json
    title: The manifest of 1.13.0
    caption: The engine’s name and version, where its core, session and pitch were taken from, a sha256 for each of its 76 Lua files, and one for the whole engine as a single bundle.
    date: '2026-12-02'
    source: https://github.com/jthingelstad/kubb-engine/blob/v1.13.0/engine.json
  - file: kubb-throwing-wood-web/whats-new-december-2.png
    title: 'What’s new, under December 2'
    caption: 'The What’s new page under “2 December 2026”. Web 1.25.0, on engine 1.13.0, says “The king is in the way” over the meter while the line to a kubb passes the king. Engine 1.13.0 starts a baton’s circle on the nearest field kubb that can be hit with the king clear, and starts kubbs thrown in half a meter to one side of the middle. Web 1.24.0, on engine 1.12.0, begins under them.'
    date: '2026-12-04'
    source: https://throwingwood.com/changelog/
bundles:
  - kubb-engine/version-1-13
  - kubb-throwing-wood-web/december-2
---

Kubbs thrown in start half a meter to one side of the middle, and a baton’s aim starts on the nearest field kubb that can be hit with the king clear.

Version 1.12.0, earlier that morning, measured again where a kubb thrown with spin comes to rest. The largest mean miss to one side fell from 11.6 centimeters to 3.5 on Park and from 53.4 to 10.0 on Mars.

![](spun-drill-1.12.0.png)

The web game moves to it the same day as version 1.25.0, one of six that day.

![](whats-new-december-2.png)
