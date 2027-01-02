---
date: 2026-12-31
kind: development
title: 'A new home page and a throw in 3D on the web'
summary: 'Web 4.0.55 gives throwingwood.com a home page that starts with the four games, a throw to watch in 3D, a rewritten Kubb Engine page and a Share page in place of Press.'
source: https://github.com/jthingelstad/throwingwood-web/pull/1051
things:
  - kubb-throwing-wood-web
  - kubb-engine
artifacts:
  - file: kubb-throwing-wood-web/home-four-games.png
    title: 'The home page, four games first'
    caption: 'The top of throwingwood.com on January 1, 2027, at 1280 pixels wide. The heading is “Play four kinds of kubb”, with Play, the App Store and the Android preview beside it. Below are pictures of Kubb, Baseball Kubb, Speed Kubb and Power Kubb, the last marked Preview. The line “Coming soon to Steam” was added the day after the page.'
    date: '2027-01-01'
    source: https://throwingwood.com/
  - file: kubb-throwing-wood-web/whats-new-4.0.55.png
    title: 'Web 4.0.55 in What’s new'
    caption: 'The entry for December 31, 2026 on throwingwood.com/changelog/, on engine 4.3.5: a new home page that starts with the four games, a baton to throw at a row, a pair or a group of kubbs in 3D, a Share page, and new pictures and clips.'
    date: '2026-12-31'
    source: https://throwingwood.com/changelog/#d-2026-12-31
  - file: kubb-engine/engine-page-3d-throw.png
    title: 'A throw in 3D on the Kubb Engine page'
    caption: 'The top of throwingwood.com/engine/ on January 1, 2027, with a throw under way in slow motion: a baton in the air, turning, on its way to a tight group of five kubbs. The choices under it are a tight group, two kubbs, one kubb or the king, and low and hard, normal, or high and soft. The line below reads “5 down. Thrown at 27 km/h (17 mph), and it hits after 0.7 seconds.”'
    date: '2027-01-01'
    source: https://throwingwood.com/engine/
  - file: kubb-engine/engine-page-one-throw.png
    title: 'One throw, step by step, and the math'
    caption: 'From the same page. One throw from the engine is drawn from the side, the baton every twentieth of a second, then six frames from the hit to 0.86 seconds later, when the baton and two kubbs lie flat. Under it, “The math inside a throw” has a row each for spin, air, wood on wood, ground and time, with the equation for each. The engine updates every piece 240 times a second, and up to 1,920 times when pieces are about to hit.'
    date: '2027-01-01'
    source: https://throwingwood.com/engine/
  - file: kubb-engine/engine-page-self-play.png
    title: 'The engine’s numbers'
    caption: 'From the same page. “The engine has played itself 20,000 times”: 1.7 million throws and 755 million steps of physics, on version 4.3. Below, the Pro Bot is set beside tournament players from 150 hand-scored games: a baseline kubb from 8 meters, 33 percent for the players and 58 for the bot; the king, 84 and 96; two field kubbs with one baton, 16 and 25. Then 220 moments marked on video, and 1,063 tests run in MuJoCo as well.'
    date: '2027-01-01'
    source: https://throwingwood.com/engine/
---

The home page now opens on the four games, Kubb, Baseball Kubb, Speed Kubb and Power Kubb, each with a picture from play. After them come what 4.3 brought, playing with friends, the Kubb Engine, and every place the game runs.

![](home-four-games.png)

## A throw in 3D

The home page and the Kubb Engine page each carry a throw a visitor can watch. They choose what to throw at and how, slow it down, and drag to look from another side. The throws are not drawn for the site. They are recorded from the engine the site carries, each time the site is built.

![](engine-page-3d-throw.png)

## The Kubb Engine page

The rest of that page was rewritten around what the engine does. One throw is drawn step by step, and a table gives the math for spin, air, wood on wood, ground and time.

![](engine-page-one-throw.png)

Then come the engine’s numbers on 4.3.5. Bots played 20,000 games to the end, 12,000 of Kubb and 2,000 each of four other modes: 1,735,123 throws and 755,241,152 steps of physics ([the figures](https://github.com/jthingelstad/throwingwood-web/blob/34a7ed2b/src/site/figures/selfplay.json)). The comparisons with hand-scored tournament games, with video of real play and with MuJoCo follow.

![](engine-page-self-play.png)

## Share

A Share page replaces the Press page. It has pictures from a phone and a television, a short upright video, the logo and the icon, a few facts, and how to embed a replay.
