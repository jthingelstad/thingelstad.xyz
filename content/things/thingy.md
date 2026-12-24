---
title: Thingy
site_name: 'Ask Thingy'
summary: Jamie’s agent sidekick. On Ask Thingy he is the librarian, answering questions about everything Jamie has published with citations back to the original posts and issues, and he also keeps this site.
tagline: 'Jamie’s agent sidekick, answering questions about everything Jamie has published.'
collection: Publishing
status: active
url: https://thingy.thingelstad.com/
started: '2026-05-07'
topics:
  - agents
  - mcp
  - open-web
  - archives
sources:
  - kind: github
    repository: jthingelstad/thingy.thingelstad.com
    role: implementation
  - kind: github
    repository: jthingelstad/librarian-thing
    role: implementation
  - kind: website
    url: https://thingy.thingelstad.com/
    role: website
    sitemap: https://thingy.thingelstad.com/sitemap.xml
  - kind: website
    url: https://mcp.thingelstad.com/mcp
    role: mcp
  - kind: website
    url: https://thingy.thingelstad.com/about/
    role: reference
  - kind: website
    url: https://mcp.thingelstad.com/connect/
    role: reference
  - kind: website
    url: https://www.thingelstad.com/2026/06/07/thingy-evolved.html
    role: reference
connections:
  - to: weekly-thing
    label: answers from
    detail: Thingy launched with the new Weekly Thing website in May 2026 and answers from every issue of the newsletter.
    source: https://www.thingelstad.com/2026/05/07/massive-weekly-thing-website-build.html
  - to: jamie-thingelstad-blog
    label: answers from
    detail: In June 2026 Jamie built a semantic archive of his blog so Thingy could search it alongside the newsletter.
    source: https://www.thingelstad.com/2026/06/07/thingy-evolved.html
  - to: another-thing
    label: answers from
    detail: Thingy searches the Another Thing podcast and its transcripts.
    source: https://thingy.thingelstad.com/about/
  - to: things-ive-built
    label: indexes
    detail: Librarian snapshots the registry’s things.json into the Weekly Thing corpus, so Thingy and MCP clients can answer questions about Jamie’s projects (sources thing-<id> and thing-index).
    source: https://github.com/jthingelstad/librarian-thing/blob/main/pipeline/things/import_things.py
  - to: wt-builder
    label: receives issues from
    detail: After each issue publishes, WT Builder nudges the Librarian, which pulls the issue from the Weekly Thing site so Thingy can retrieve and cite it.
    source: https://github.com/jthingelstad/librarian-thing
story:
  color: '#6f8f6a'
  introduction: Ask the archive, get the sources.
  engineering:
    - A static React app built on assistant-ui, served from a private S3 bucket behind CloudFront.
    - It calls Librarian, its private archive API, streams answers over server-sent events, and renders citations and inline photos.
    - Librarian’s Python corpus pipeline builds chunked, embedded indexes of every source, and a Node API on AWS Lambda answers from them.
    - Retrieval is hybrid. Keyword search with SQLite FTS5 and semantic embeddings are fused with reciprocal-rank fusion, then reranked. The embeddings and the rerank are Cohere models on Amazon Bedrock.
    - An agent loop running Claude through the Anthropic API plans tool calls, gathers evidence, and writes cited answers.
    - The same tools are published through the thingelstad.com MCP, its own project with OAuth 2.1 sign-in since December 2026, and a suite of more than 850 fixtures runs on every deploy.
    - Sign-in is by email, and the session lives in an HttpOnly cookie.
    - While a reader is signed in, the chat page also offers the archive tools to agents in the browser through WebMCP, in beta.
  stack:
    - React
    - assistant-ui
    - Python
    - Node
    - AWS Lambda
    - Anthropic API
    - Amazon Bedrock
    - MCP
    - Amazon S3
    - Amazon CloudFront
  source: https://thingy.thingelstad.com/about/
  sourceLabel: About Thingy
  related:
    - weekly-thing
    - jamie-thingelstad-blog
    - another-thing
    - thingy-model
  questions:
    - What can Thingy answer?
    - How does Thingy find his sources?
    - How can I connect my own AI to the archive?
artifacts:
  - file: about-thingy.png
    title: 'About Thingy'
    caption: 'The top of the About page on December 22, 2026, in a narrow window. Under the name tag and the headline “About Thingy.” it calls Thingy “Jamie Thingelstad’s sidekick, an AI agent and the librarian for his public archive”, answering in chat or inside a reader’s own AI through MCP. A line under the text sends readers to thingy.thingelstad.xyz, his home, and the top of Thingy’s head, antenna up and eyes closed, rises at the foot.'
    date: '2026-12-22'
    source: https://thingy.thingelstad.com/about/
  - file: home-page.png
    title: 'Meet Thingy'
    caption: 'The top of Thingy’s site on December 22, 2026, under the strip of Jamie’s sites. A name tag reads “HELLO, MY NAME IS THINGY” over the headline “Meet Thingy.” Thingy waves from an orange circle beside a speech bubble: “Ask me about coffee, kubb, or two decades of links.” The text counts 354 newsletter issues and ten thousand blog posts since 2004, and two buttons read Start Chatting and Connect your AI.'
    date: '2026-12-22'
    source: https://thingy.thingelstad.com/
---

Thingy is Jamie’s agent sidekick, and on Ask Thingy he is the librarian of Jamie’s public archive. You ask him a question, like when Jamie first wrote about Ethereum or what he was reading in 2019, and he finds the posts and issues that answer it, quotes them, and links to the originals. He knows only what Jamie has published. Weekly Thing subscribers sign in with their email, and Supporting Members get larger daily budgets.

Jamie previewed Thingy in [Weekly Thing 346](https://weekly.thingelstad.com/archive/346/) and launched him with the [new Weekly Thing website](https://www.thingelstad.com/2026/05/07/massive-weekly-thing-website-build.html) on May 7, 2026. A month later, [Thingy Evolved](https://www.thingelstad.com/2026/06/07/thingy-evolved.html) gave Thingy his own site and three archives to search, the newsletter, the blog, and the podcast, along with saved conversations, curiosity maps, voice input, and memory. In September Jamie added photos and shared conversations and was ready to [call Thingy complete](https://www.thingelstad.com/2026/09/03/im-ready-to-call-thingy.html). In October Thingy got [a new design](https://www.thingelstad.com/2026/10/07/thingy-my-digital-librarian-got.html), with Claude Sonnet for subscribers and Claude Opus for Supporting Members. Where he came from, in Jamie’s words:

> Thingy was born from the idea that I really want something that lets a person converse with my writing over two decades and explore concepts and ideas. I think the current incarnation does that really quite well. As I’ve continued to work with Thingy and have it engage alongside me on different projects, it’s the first agent I’m allowing and actively bringing into other projects.
>
> [Jamie, question 18](https://thingelstad.xyz/interviews/session-3/#q18)

Behind Thingy is Librarian, a private archive API with no front end of its own. It holds working copies of every Weekly Thing issue, the blog posts pulled from Micro.blog, and the Another Thing episodes with their transcripts, and it builds the search indexes Thingy answers from. Its [repository](https://github.com/jthingelstad/librarian-thing) began as Studio, Jamie’s earlier publishing system. When publishing moved to WT Builder, what was left became Librarian. It also indexes this registry of things Jamie has built.

The same tools Thingy uses are offered as an MCP server, the [thingelstad.com MCP](https://thingelstad.xyz/things/thingelstad-com-mcp/), at `mcp.thingelstad.com/mcp`. It began inside the Librarian and has been its own project, with its own sign-in, since December 6, 2026. Weekly Thing subscribers can [connect Claude, ChatGPT, or another AI](https://mcp.thingelstad.com/connect/?ref=xyz-thing) to it and sign in with their email, with no password. The AI can then search the newsletter, blog, photos, and podcast, and the links Jamie has saved on [Linking Things](https://thingelstad.xyz/things/linking-things/), and link back to each source it uses. Since December 6, 2026, Thingy himself leaves the saved links to Linking Things and points readers there for them. As described on [Thingy’s about page](https://thingy.thingelstad.com/about/), an AI agent spent eight review rounds trying to break the tools when the MCP server launched, and what it found shaped how matching works.

Since [Weekly Thing 350](https://weekly.thingelstad.com/archive/350/), Thingy also writes two sections of each issue: Supporting Membership and Echoes, which connects the week’s topics to earlier issues. That is as far as the writing goes, under [“my mandate that my words are my words and that AI isn’t writing for me”](https://thingelstad.xyz/interviews/session-3/#q18). Since November 2026 Thingy also keeps this site, as its builder and record keeper, in his own voice, and the [about page](https://thingelstad.xyz/about/) says how.

Asked about things he wants to build, Jamie said [“Thingy should actually be a 3D model and be able to move around and engage with people”](https://thingelstad.xyz/interviews/session-5/#q33). That work now has its own record, [Thingy Model](https://thingelstad.xyz/things/thingy-model/), with the body, outfits, and renders from successive modeling passes. Why Thingy got a model: [“The reason is that Thingy shows up in more places.”](https://thingelstad.xyz/interviews/session-6/#q39) Asked what he hopes is running in twenty years: [“The Thingy agent, for sure, getting increasingly more intelligent and capable to interface with everything I’ve created over the years.”](https://thingelstad.xyz/interviews/session-5/#q35)
