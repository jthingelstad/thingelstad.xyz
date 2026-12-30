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
  - file: sale-2026.png
    title: 'We raised $8,260.'
    caption: 'The top of the 2026 sale’s page on December 18, 2026: $8,260 raised, 278 candles, 75 folks who took part and 4 organizations, with a line under them, “Plus $1,290 from the Holiday Market that year.”'
    date: '2026-12-18'
    source: https://things4good.xyz/2026/
  - file: year-by-year.png
    title: 'The good, year by year'
    caption: 'Part of the front page on December 18, 2026. On black, “Together we’ve raised $42,062”, with 26 organizations supported, 6 years and counting and $25 per candle. Under it a bar for each year from $4,757 in 2021 to $9,773 in 2025 and $9,550 in 2026, in orange for the candle sale with green on top for markets and events, then 1,403 candles sold, 475 people and 56,120 hours of candlelight.'
    date: '2026-12-18'
    source: https://things4good.xyz/
  - file: candles-left.png
    title: 'How many are left'
    caption: 'The Candles page on December 18, 2026, with a tag on each scent’s card. Just Crackle has 11 left, Charcoal Rose is sold out, True North has 9, T4G Labs 14, Winter Wonderland 5, Rekindled 17 and Pumpkin Pie 11, and two more scents are each down to their last candle. The menu’s date now reads Nov 6–7, 2027.'
    date: '2026-12-18'
    source: https://things4good.xyz/candles/
  - file: results-2026.png
    title: 'The 2026 results: $10,020 raised'
    caption: 'The top of the 2026 page on December 25, 2026, under the label “2026 Results”. Four boxes hold $10,020 raised, up 2.5%, 345 candles, 110 orders and 4 organizations. Under them, “Where the candles were sold.” begins, with one bar in orange, blue and green over the start of a table. The menu reads Candles, Order, Impact, Numbers, Maker Night and FAQ, with the next sale’s dates, Nov 6–7, 2027.'
    date: '2026-12-25'
    source: https://things4good.xyz/2026/
  - file: where-sold.png
    title: 'Where the candles are sold'
    caption: 'A part of the Numbers page on December 25, 2026. A bar for each year from 2021 to 2026 is stacked in orange for the candle sale, blue for online and green for markets and events, from $4,757 to $10,020. In 2026 the blue part is the largest. The table under it gives each year by where it was sold: 2026 is $3,915 at the candle sale, $4,695 online and $1,410 at markets and events, from 110 orders and 345 candles. All years come to $42,532, 435 orders and 1,495 candles. A note at the foot says the online order form arrived in 2026.'
    date: '2026-12-25'
    source: https://things4good.xyz/stats/
---

It began with a wooden-wick candle. Jamie found them at a winter market, and by early 2020 had a box of supplies from The Wooden Wick Co. and was [making his own](https://weekly.thingelstad.com/archive/137/). By the end of that year he had a [Wicky Thing Candles](https://web.archive.org/web/20201230115619/https://www.thingelstad.com/candles/) page with named scents like Lit, Cake Eater, and Man in the Pants. In September 2021 each family at Olson Family Vacation won a custom Wicky Thing candle in Tammy’s scavenger hunt ([Weekly Thing 194](https://weekly.thingelstad.com/archive/194/)). The market, in his words:

> We went to a winter market, and I saw these wooden wick candles that had a crackling sound. I had never seen a wooden wick candle before, and I was intrigued, because we had a gas fireplace at our house. I like having a fire, but I miss the crackle of a real fire.
>
> [Jamie, question 22](https://thingelstad.xyz/interviews/session-3/#q22)

That fall the family turned the candles into a fundraiser. The first Things 4 Good Fall Fundraiser, on November 6 and 7, 2021, sold 134 Wicky Thing Candles in four scents, along with the first Jiggy Thing Puzzle, Four Bees Honey from Tammy’s sister Angie, and cookies Tammy and the kids baked. It [raised $4,757](https://www.thingelstad.com/2021/11/09/things-good-fall.html) for four nonprofits, one picked by each of them: Tammy, Mazie, Tyler, and Jamie, with buyers choosing how to split their donation. The name plays on the family name: four Things, four causes. “All four of us ‘Things’ are working away,” Jamie wrote as they got ready. That November he also set up a crypto donor-advised fund named [Things 4 Good on Endaoment](https://www.thingelstad.com/2021/11/28/things-good-on.html) and made its first grant, to the Internet Archive.

The sale was Tammy’s idea. The first batch went wrong: [“the very first candles I poured, I did all the math wrong, and they were horribly overscented, gave everybody headaches, and I just had to get rid of them”](https://thingelstad.xyz/interviews/session-3/#q22). The second batch went into gift bags, people asked to buy more, and [“Tammy had the brilliant idea that we shouldn’t sell these candles as a side hobby. How about instead we do an annual fundraiser where we sell candles and give all the money to nonprofits?”](https://thingelstad.xyz/interviews/session-3/#q22)

It became a family tradition. In 2022 they made 180 candles and [sold 172](https://www.thingelstad.com/2022/11/27/101105.html), raising $5,217. Totals grew each year, to $5,755 in 2023 and $7,010 in 2024, when the first day of the sale moved to the Mount Olivet Holiday Boutique. The 2025 sale, marked with a “5th Anniversary” POAP, sold 321 candles and [raised $9,048](https://www.thingelstad.com/2025/11/16/things-good-candle-fundraiser-results.html), for [$31,787 over five years](https://www.thingelstad.com/2025/11/16/things-good-five-year-impact.html). Each year Jamie posts the results and a look at the sale’s data. The candles now go by the Things 4 Good name, and every candle is still a $25 donation.

In 2026 the fundraiser got its own site, [things4good.xyz](https://things4good.xyz/), with the sale, every organization supported, and the numbers by year, all calculated from one dataset of sale events. The 2026 sale, the sixth, was set for November 7 and 8, with a new Maker Night where six guests pour their own candles.

On December 7, 2026, the whole site was drawn again to look like the jars. It is [white paper, black ink and typewriter headings](/artifacts/things-4-good/home.png/), with marigold the one accent and square black buttons, after the hand-drawn labels the candles wear ([the pull request](https://github.com/jthingelstad/things4good.xyz/pull/79)). [The candles](/artifacts/things-4-good/candles.png/) and [the impact](/artifacts/things-4-good/impact.png/) pages follow it, and the cards the site shares are drawn the same way ([the pull request](https://github.com/jthingelstad/cards.thingelstad.com/pull/24)).

The 2026 results went on the site on December 16 ([the pull request](https://github.com/jthingelstad/things4good.xyz/pull/86)). [The sale raised $8,260](/artifacts/things-4-good/sale-2026.png/) from 278 candles, with 75 people taking part, and four organizations shared it: Cure Alzheimer’s Fund, Wilderness Canoe Base, Bridging and Physicians for a National Health Program. A holiday market a friend hosted that December added $1,290 ([the pull request](https://github.com/jthingelstad/things4good.xyz/pull/90)). [The site’s count](/artifacts/things-4-good/year-by-year.png/) now stands at $42,062 for 26 organizations over six years, from 1,403 candles. The Candles page says [how many of each scent are left](/artifacts/things-4-good/candles-left.png/) ([the pull request](https://github.com/jthingelstad/things4good.xyz/pull/91)).

The count closed on December 23, when the last cash from the holiday market was entered: $10,020 from 110 orders and 345 candles, the first year past $10,000 ([Jamie’s post](https://www.thingelstad.com/2026/12/23/things-good-candle-fundraiser-results.html), [the pull request](https://github.com/jthingelstad/things4good.xyz/pull/99)). The four organizations share it, and six years of sales have raised $42,532 for 26 organizations, from 1,495 candles. The same day the site was rebuilt around its figures, which now come from the family’s Grist document. There is [a page for each year](/artifacts/things-4-good/results-2026.png/), from 2021 to 2026, and the Numbers page charts every year by [where the candles were sold](/artifacts/things-4-good/where-sold.png/): at the candle sale, online or at a market ([the pull request](https://github.com/jthingelstad/things4good.xyz/pull/96)). In 2026 online came first, at $4,695, with the sale at the house at $3,915 and the holiday market at $1,410 ([his second post](https://www.thingelstad.com/2026/12/23/things-good-candle-fundraiser-insights.html)). The count of people who have taken part went from 475 to 262, now counted from the orders, so a buyer who comes back every year is one person ([the pull request](https://github.com/jthingelstad/things4good.xyz/pull/105)). The next sale is set for November 6 and 7, 2027.
