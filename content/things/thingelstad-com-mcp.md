---
title: thingelstad.com MCP
summary: 'Jamie’s public archive as tools for an AI: The Weekly Thing, the blog, the Another Thing podcast, Linking Things and this registry, through one remote MCP server that Weekly Thing subscribers sign in to.'
tagline: 'Jamie’s archive as tools for your AI, for Weekly Thing subscribers.'
collection: Publishing
status: active
url: https://mcp.thingelstad.com/
started: '2026-08-29'
topics:
  - mcp
  - agents
  - archives
  - open-web
sources:
  - kind: github
    repository: jthingelstad/mcp.thingelstad.com
    role: implementation
  - kind: github
    repository: jthingelstad/librarian-thing
    role: implementation
  - kind: website
    url: https://mcp.thingelstad.com/
    role: website
  - kind: website
    url: https://mcp.thingelstad.com/mcp
    role: mcp
  - kind: website
    url: https://mcp.thingelstad.com/connect/
    role: reference
  - kind: website
    url: https://mcp.thingelstad.com/tools/
    role: reference
connections:
  - to: thingy
    label: serves the archive tools of
    detail: The tools are the Librarian’s, the archive system behind Thingy, and Thingy’s chat answers from the same ones, all but the saved links, which since December 6, 2026 only the MCP reads. The MCP began inside the Librarian on August 29, 2026 and moved out into its own project on December 6, 2026, with accounts of its own.
    source: https://github.com/jthingelstad/mcp.thingelstad.com
  - to: weekly-thing
    label: is open to subscribers of
    detail: Sign-in checks for a Weekly Thing subscription, free or paid, and Supporting Members get twice the daily calls. Every issue of the newsletter is in the archive it reads.
    source: https://mcp.thingelstad.com/
  - to: jamie-thingelstad-blog
    label: reads
    detail: Every post on the blog is in the archive the MCP’s tools search and read.
    source: https://mcp.thingelstad.com/
  - to: another-thing
    label: reads
    detail: The podcast’s episodes and their transcripts are in the archive the MCP’s tools search and read.
    source: https://mcp.thingelstad.com/
  - to: linking-things
    label: holds every link of
    detail: A call that names the source kind link reads the links saved on Linking Things. Linking Things retired its own MCP server into this one on December 5, 2026, and its /mcp/ page points here.
    source: https://github.com/jthingelstad/links.thingelstad.xyz/pull/64
  - to: things-ive-built
    label: answers questions about
    detail: Every thing in this registry is a source in the MCP, as thing- and the thing’s id, with thing-index listing them all.
    source: https://mcp.thingelstad.com/
  - to: escaping-things
    label: answers questions about
    detail: Since December 6, 2026, three tools of the MCP’s own, escape_rooms, escape_room and escape_stats, read every room the escape room team has played, with its players, result and reviews, from the site’s open data file, /rooms.json, and work out what its stats page shows.
    source: https://github.com/jthingelstad/mcp.thingelstad.com/pull/6
story:
  color: '#2f5d7c'
  introduction: The archive, for any AI that speaks MCP.
  engineering:
    - One AWS Lambda function behind CloudFront serves the protocol, the sign-in and the pages, and one DynamoDB table holds the accounts, the connections and the call record.
    - It speaks the 2026-07-28 revision of the Model Context Protocol over Streamable HTTP, and still answers clients that start with initialize on the 2025 revisions.
    - Sign-in is OAuth 2.1. A client names itself with a Client ID Metadata Document or registers on its own, and a reader proves a Weekly Thing subscription with a six-digit code sent from mcp@thingelstad.com through Amazon SES.
    - The archive tools stay the Librarian’s. The MCP lists and calls them over a versioned contract signed with AWS IAM, so a change to a tool reaches every client with no deploy of the MCP.
    - The Escaping Things tools are the MCP’s own. They read the escape room site’s /rooms.json, a file with a version number that both sides keep in step, and hold it in memory for fifteen minutes.
    - For each call the record keeps the tool, the names of its arguments but never their values, the outcome and the app, for 45 days, and the reader sees it on the account page.
  stack:
    - Node
    - AWS Lambda
    - Amazon DynamoDB
    - Amazon CloudFront
    - Amazon SES
    - MCP
    - OAuth 2.1
  source: https://mcp.thingelstad.com/
  sourceLabel: thingelstad.com MCP
  related:
    - thingy
    - linking-things
    - weekly-thing
  questions:
    - How do I connect my AI to it?
    - Who can sign in?
    - What does it keep about my calls?
artifacts:
  - file: tools.png
    title: The Tools page
    caption: 'The Tools page on December 8, 2026: “What your AI can do with the archive: the same list it reads from the server (version 1.2.1+tools.2c13e740).” The first two tools are search_faq, under Thingy FAQ, and search_archive.'
    date: '2026-12-08'
    source: https://mcp.thingelstad.com/tools/
  - file: connect.png
    title: Connect your AI
    caption: 'The Connect page: “Every client needs only the address”, with https://mcp.thingelstad.com/mcp in a box, then the steps for Claude and for ChatGPT, and Claude Code beginning under them.'
    date: '2026-12-08'
    source: https://mcp.thingelstad.com/connect/
---

The thingelstad.com MCP is Jamie’s public archive as tools for an AI. A reader adds one address, `https://mcp.thingelstad.com/mcp`, to Claude, ChatGPT, Claude Code, Codex or any other MCP client, and their AI can then search and read The Weekly Thing, the blog, the Another Thing podcast, Linking Things and this registry, count and trace a topic across the years, look at the archive’s photos, look up the rooms Jamie’s escape room team has played, and link to every source it uses. It only reads.

It is for Weekly Thing subscribers, free or paid. They sign in with the address they subscribe with and a six-digit code from `mcp@thingelstad.com`, with no password, and the [connect page](https://mcp.thingelstad.com/connect/?ref=xyz-thing) has the steps for each client. Each reader gets 500 calls a day, and Supporting Members twice that. For each call the server keeps when it came, which tool, the names of its arguments but not their values, the outcome and the app that made it, for 45 days, and the reader can see all of it on their account page.

It began as part of Thingy. On August 29, 2026 the [Librarian](https://github.com/jthingelstad/librarian-thing), the archive system behind Thingy, started serving the tools Thingy answers from as an MCP server at `librarian.thingelstad.com/mcp`, with sign-in through Thingy’s accounts. The same day an AI agent ran [eight review rounds](https://github.com/jthingelstad/librarian-thing/blob/main/docs/REVIEW-2026-09-29-mcp-corpus.md) against the tools, and its findings fixed how they match words, the evidence they return and the size of their answers. The server took the name thingelstad.com MCP on December 5, 2026, the day Linking Things [retired its own MCP server](https://github.com/jthingelstad/links.thingelstad.xyz/pull/64) into it.

On December 6, 2026 it became a project of its own at [mcp.thingelstad.com](https://mcp.thingelstad.com/?ref=xyz-thing), with its own [public repository](https://github.com/jthingelstad/mcp.thingelstad.com), accounts apart from Thingy’s, and pages that say what it is, how to connect and what [every tool](https://mcp.thingelstad.com/tools/?ref=xyz-thing) does. The archive tools are still the Librarian’s: the MCP decides who may call and how often, and the Librarian decides what each tool does. [The Tools page](/artifacts/thingelstad-com-mcp/tools.png/) prints the list a client reads from the server, with the server’s version, and [Connect](/artifacts/thingelstad-com-mcp/connect.png/) has the steps for each client.

The same day it took on three tools of its own over a second source of data, its first besides the Librarian ([pull request 6](https://github.com/jthingelstad/mcp.thingelstad.com/pull/6)). `escape_rooms`, `escape_room` and `escape_stats` answer about [Escaping Things](https://thingelstad.xyz/things/escaping-things/), the escape room team of Tammy, Mazie, Tyler and Jamie: every room they have played, with its players, its result and each player’s review, and the numbers on the site’s [stats page](https://escape.thingelstad.com/stats/?ref=xyz-thing), worked out the same way. The tools read the site’s open data file, `/rooms.json`, which carries a version number so neither side changes its shape alone, and keep it for fifteen minutes. Played rooms only: no photos and no rooms still to come. Thingy does not answer from them.
