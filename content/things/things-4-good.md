---
title: Things 4 Good
summary: 'The Thingelstad family’s yearly sale of hand-poured wooden-wick candles, with every dollar going to four nonprofits they pick.'
tagline: 'The family’s yearly candle sale, every dollar to four nonprofits.'
collection: Personal tools and making
status: active
url: https://things4good.xyz/
started: '2020'
topics:
  - making
sources:
  - kind: github
    repository: jthingelstad/things4good.xyz
    role: implementation
  - kind: website
    url: https://things4good.xyz/
    role: website
    sitemap: https://things4good.xyz/sitemap.xml
  - kind: website
    url: https://www.thingelstad.com/projects/fall-fundraiser/
    role: reference
  - kind: website
    url: https://web.archive.org/web/20201230115619/https://www.thingelstad.com/candles/
    role: reference
  - kind: website
    url: https://www.thingelstad.com/2022/11/27/101105.html
    role: reference
  - kind: website
    url: https://www.thingelstad.com/2025/11/16/things-good-five-year-impact.html
    role: reference
connections:
  - to: jiggy-thing-puzzles
    label: sold
    detail: 'The first sale in 2021 introduced Jiggy Thing Puzzle #001 alongside the candles, and the 2022 sale offered it again.'
    source: https://www.thingelstad.com/2021/11/09/things-good-fall.html
story:
  color: '#dda73f'
  introduction: Make something small. Do some good.
  engineering:
    - One event dataset records each sale and its allocations to supported organizations.
    - Totals, charts, and other impact figures are calculated from that shared dataset.
    - An Eleventy build delivers a static site, with small interactive enhancements for exploration.
  stack:
    - Eleventy
    - JavaScript
    - Data-driven content
  related: []
  questions:
    - How is the fundraiser’s impact calculated?
    - Show me other community projects.
artifacts:
  - file: home.png
    title: 'The front page, drawn like a label'
    caption: 'The top of things4good.xyz on December 8, 2026: “Hand-poured candles, 100% for good.” in typewriter letters, black on white with the last line in marigold, beside a photograph of candles in coloured jars with hand-drawn labels. The menu reads Fundraiser, Candles, Impact, Numbers, Maker Night and FAQ, with a square black Order candles button.'
    date: '2026-12-08'
    source: https://things4good.xyz/
  - file: candles.png
    title: Pick your scents
    caption: 'The Candles page, “The 2026 lineup”: 14 scents, each 12 oz of soy wax, hand-poured with a wooden wick, and every candle a $25 donation. The first three cards begin under it, each a label drawn by hand in black line.'
    date: '2026-12-08'
    source: https://things4good.xyz/candles/
  - file: impact.png
    title: Where the good has gone
    caption: 'The Impact page: “Where the good has gone.” over four boxes, $32,512 raised since 2021, 22 organizations, 5 years and about 1,125 candles poured. Under them: four family picks, the buyer’s choice, and every dollar.'
    date: '2026-12-08'
    source: https://things4good.xyz/impact/
---

It began with a wooden-wick candle. Jamie found them at a winter market, and by early 2020 had a box of supplies from The Wooden Wick Co. and was [making his own](https://weekly.thingelstad.com/archive/137/). By the end of that year he had a [Wicky Thing Candles](https://web.archive.org/web/20201230115619/https://www.thingelstad.com/candles/) page with named scents like Lit, Cake Eater, and Man in the Pants. In September 2021 each family at Olson Family Vacation won a custom Wicky Thing candle in Tammy’s scavenger hunt ([Weekly Thing 194](https://weekly.thingelstad.com/archive/194/)). The market, in his words:

> We went to a winter market, and I saw these wooden wick candles that had a crackling sound. I had never seen a wooden wick candle before, and I was intrigued, because we had a gas fireplace at our house. I like having a fire, but I miss the crackle of a real fire.
>
> [Jamie, question 22](https://thingelstad.xyz/interviews/session-3/#q22)

That fall the family turned the candles into a fundraiser. The first Things 4 Good Fall Fundraiser, on November 6 and 7, 2021, sold 134 Wicky Thing Candles in four scents, along with the first Jiggy Thing Puzzle, Four Bees Honey from Tammy’s sister Angie, and cookies Tammy and the kids baked. It [raised $4,757](https://www.thingelstad.com/2021/11/09/things-good-fall.html) for four nonprofits, one picked by each of them: Tammy, Mazie, Tyler, and Jamie, with buyers choosing how to split their donation. The name plays on the family name: four Things, four causes. “All four of us ‘Things’ are working away,” Jamie wrote as they got ready. That November he also set up a crypto donor-advised fund named [Things 4 Good on Endaoment](https://www.thingelstad.com/2021/11/28/things-good-on.html) and made its first grant, to the Internet Archive.

The sale was Tammy’s idea. The first batch went wrong: [“the very first candles I poured, I did all the math wrong, and they were horribly overscented, gave everybody headaches, and I just had to get rid of them”](https://thingelstad.xyz/interviews/session-3/#q22). The second batch went into gift bags, people asked to buy more, and [“Tammy had the brilliant idea that we shouldn’t sell these candles as a side hobby. How about instead we do an annual fundraiser where we sell candles and give all the money to nonprofits?”](https://thingelstad.xyz/interviews/session-3/#q22)

It became a family tradition. In 2022 they made 180 candles and [sold 172](https://www.thingelstad.com/2022/11/27/101105.html), raising $5,217. Totals grew each year, to $5,755 in 2023 and $7,010 in 2024, when the first day of the sale moved to the Mount Olivet Holiday Boutique. The 2025 sale, marked with a “5th Anniversary” POAP, sold 321 candles and [raised $9,048](https://www.thingelstad.com/2025/11/16/things-good-candle-fundraiser-results.html), for [$31,787 over five years](https://www.thingelstad.com/2025/11/16/things-good-five-year-impact.html). Each year Jamie posts the results and a look at the sale’s data. The candles now go by the Things 4 Good name, and every candle is still a $25 donation.

In 2026 the fundraiser got its own site, [things4good.xyz](https://things4good.xyz/), with the sale, every organization supported, and the numbers by year, all calculated from one dataset of sale events. The 2026 sale, the sixth, is set for November 7 and 8, with a new Maker Night where six guests pour their own candles.

On December 7, 2026, the whole site was drawn again to look like the jars. It is [white paper, black ink and typewriter headings](#artifact-home.png), with marigold the one accent and square black buttons, after the hand-drawn labels the candles wear ([the pull request](https://github.com/jthingelstad/things4good.xyz/pull/79)). [The candles](#artifact-candles.png) and [the impact](#artifact-impact.png) pages follow it, and the cards the site shares are drawn the same way ([the pull request](https://github.com/jthingelstad/cards.thingelstad.com/pull/24)).
