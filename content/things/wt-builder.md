---
title: WT Builder
summary: 'The app Jamie writes and sends the Weekly Thing in, as a website, an email, and a podcast, and makes Another Thing with.'
collection: Publishing
status: active
url: https://github.com/jthingelstad/wt-builder
started: '2026-09-20'
topics:
  - open-web
  - agents
  - mcp
sources:
  - kind: github
    repository: jthingelstad/wt-builder
    role: implementation
  - kind: website
    url: https://www.thingelstad.com/2026/09/20/i-just-published-weekly-thing.html
    role: reference
connections:
  - to: weekly-thing
    label: publishes
    detail: WT Builder authors issues and sends the website, email, and audio editions of Weekly Thing.
    source: https://www.thingelstad.com/2026/09/20/i-just-published-weekly-thing.html
  - to: another-thing
    label: authors
    detail: Another Thing podcast authoring moved into WT Builder in October 2026.
    source: https://github.com/jthingelstad/wt-builder/commit/bea76c7ef4fc79a878072feebf694ce18ad217ea
artifacts:
  - file: workflow-current-2026-07-26.md
    title: 'What the Shortcuts did'
    caption: 'The old way, written down on the night the repository began. Build Issue called a shortcut for each section and joined up the Markdown that came back. The note lists what to keep from nine years of it and what to be rid of, such as links that could not be put in a new order by hand.'
    date: '2026-07-26'
    source: https://github.com/jthingelstad/wt-builder/blob/918b6fea5b489773738ac64a89765864574b0ee3/docs/workflow-current.md
  - file: product-brief-2026-07-26.md
    title: 'The first brief'
    caption: 'What WT Builder was to be, from the same night: one editor, one issue at a time, eight jobs from bringing in links to publishing, and a list of what it would not be, beginning with a general creative studio.'
    date: '2026-07-26'
    source: https://github.com/jthingelstad/wt-builder/blob/918b6fea5b489773738ac64a89765864574b0ee3/docs/product-brief.md
  - file: canvas.jpg
    title: 'The editor, as designed'
    caption: 'The design’s picture of the editor, with a sample issue 350 called Item by Item. The outline is at the left, from Intro to Membership, each row with arrows to move it, and the page at the right is edited in place. Website, Email and Audio are three views of the same issue.'
    date: '2026-08-27'
    source: https://github.com/jthingelstad/wt-builder/blob/c3fc4f52dd8cedf2b5dce6500294ab859133ca38/design/screenshots/canvas.jpg
---

WT Builder is the app Jamie writes the Weekly Thing in. He started building it with Claude in July 2026, from [a one-page brief](/artifacts/wt-builder/product-brief-2026-07-26.md/), to replace the Weekly Thing Studio, the team of Discord agents he started in May 2026, and [the Shortcuts workflow](/artifacts/wt-builder/workflow-current-2026-07-26.md/) he used for nine years. It combines what he writes for an issue with links and posts pulled from Pinboard and Micro.blog. The issue stays structured until it is sent, and then WT Builder renders three different editions: the website, the Buttondown email, and the audio edition for the podcast. The [README](https://github.com/jthingelstad/wt-builder) says it is narrow on purpose: “one editor, one current issue, one newsletter.” What was wrong with the old way, in his words:

> The biggest issue was that it was a one-way pipe. I could create content, but if I changed anything further down the line, it was really difficult to make that change back in the source material. The other thing was that it was not at all what you see is what you get. … All of that is why I ended up creating WT Builder, again enabled by the fact that I could build it with agentic technology. Otherwise it would have been incredibly expensive and far too time consuming to create an application only I would ever use.
>
> [Jamie, question 13](https://thingelstad.xyz/interviews/session-2/#q13)

[Weekly Thing 350](https://www.thingelstad.com/2026/09/20/i-just-published-weekly-thing.html), sent on September 20, 2026, was the first issue made in it. He had Claude watch him use it that first time and fix problems as they came up. The next day they [reworked the audio edition](https://www.thingelstad.com/2026/09/21/weekly-thing-podcast-improvements.html), with better pauses, section announcements, and pronunciation, plus links in the episode descriptions. In October he [added an MCP server](https://www.thingelstad.com/2026/10/03/my-newest-mcp-experiment-was.html) so Claude could follow along as he writes and point out typos and grammar.

On October 11, 2026, WT Builder also [took over the Another Thing podcast](https://github.com/jthingelstad/wt-builder/commit/bea76c7ef4fc79a878072feebf694ce18ad217ea) from the retired Another Thing Builder, and it [“has the ability to help me flesh out Another Thing podcast episodes”](https://thingelstad.xyz/interviews/session-3/#q21). He keeps the Shortcuts workflow around as a fallback.

WT Builder can also read an issue before it goes and leave notes on it. Until December 12, 2026, it always found something more to change. Since that day the read [says whether the issue can go](https://github.com/jthingelstad/wt-builder/pull/26): ready, ready with notes, or worth another pass. Each note is marked as one to fix or one to consider, and the next read remembers what became of the last one’s notes.
