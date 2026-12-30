---
title: mb
summary: 'A command-line tool and MCP server for Micro.blog, built for Jamie’s agent Otto and installed through Homebrew.'
collection: Developer tools and systems
status: active
url: https://github.com/jthingelstad/mb
started: '2026-03'
topics:
  - agents
  - mcp
  - open-web
sources:
  - kind: github
    repository: jthingelstad/mb
    role: implementation
  - kind: github
    repository: jthingelstad/homebrew-tap
    role: distribution
  - kind: website
    url: https://www.thingelstad.com/2026/10/05/mb-with-mcp-support.html
    role: reference
connections:
  - to: jamie-thingelstad-blog
    label: works with its platform
    detail: mb is a CLI and MCP interface for Micro.blog, the platform on which Jamie publishes his blog.
    source: https://github.com/jthingelstad/mb
  - to: otto
    label: was built for
    detail: Jamie built mb so Otto could post to its own Micro.blog blog. Otto was the user giving feedback, and it uses mb through a Skill.
    source: https://weekly.thingelstad.com/archive/342/
story:
  color: '#24272d'
  introduction: An open-web tool built for people, scripts, and agents.
  engineering:
    - The CLI and MCP tools share the same service layer.
    - Write operations return durable receipts so an uncertain result can be checked before a request is sent again.
    - 'Since 2.5.0 an edit can carry `--source-hash`, the hash of the post or page as it was read. If it has changed since, mb answers 409 and sends nothing.'
    - An optional MCP server exposes 23 typed tools. It installs through Homebrew.
  stack:
    - Python
    - CLI
    - MCP
    - Micro.blog
  source: https://github.com/jthingelstad/mb
  related:
    - otto
    - jamie-thingelstad-blog
  questions:
    - How does mb work with AI agents?
    - What is interesting about its write receipts?
artifacts:
  - file: release-2.3.0.md
    title: 'The notes of 2.3.0'
    caption: 'What the release said, as it is on GitHub: how to install or upgrade with Homebrew, and one entry, Pages. The page commands manage the selected blog’s pages by ID through Micro.blog’s XML-RPC page methods, because an update by URL can land on the built-in About page and still report success. Edits go through the usual write receipts and are read back. Pages are in the command line only for now.'
    date: '2026-12-19'
    source: https://github.com/jthingelstad/mb/releases/tag/v2.3.0
  - file: pages-2.3.0.md
    title: 'Pages, in the README'
    caption: 'The part of the README on pages at version 2.3.0, cut out as it is there. Six commands list, get, make from text or from a file, edit and delete, each page addressed by its ID. A paragraph under them says why pages go through XML-RPC, and that a built-in page, About, Archive, Photos or Replies, makes its own text, so only its place in the menu can change.'
    date: '2026-12-19'
    source: https://github.com/jthingelstad/mb/blob/v2.3.0/README.md
  - file: release-2.4.0.md
    title: 'The notes of 2.4.0'
    caption: 'What the release said, as it is on GitHub, in ten entries. A profile can list a blog’s former hostnames, because Micro.blog keeps a post’s URL as it was written and mb refused to edit such a post as not the selected blog’s. A content edit keeps the post’s categories, which Micro.blog clears when an update replaces only the content. A slug matches whole path segments, so `1.html` no longer finds `11.html`. `mb poll` waits between 1 and 3600 seconds and exits on a refused token. The live smoke test runs on a dedicated test blog and refuses to start against any other.'
    date: '2026-12-24'
    source: https://github.com/jthingelstad/mb/releases/tag/v2.4.0
  - file: release-2.4.1.md
    title: 'The notes of 2.4.1'
    caption: 'What the release said, as it is on GitHub: “Fixes from a review of the write commands. No new commands or settings.” Eleven entries follow. An empty `--blog` is refused, where it used to post to the account’s default blog. `mb post edit` reads the post back and names any fields that did not match. A reply goes only to the post that was named. `mb poll` reads every new post, not one page of 50, and `mb inbox` finds new mentions by their order in the feed.'
    date: '2026-12-24'
    source: https://github.com/jthingelstad/mb/releases/tag/v2.4.1
  - file: release-2.5.0.md
    title: 'The notes of 2.5.0'
    caption: 'What the release said, as it is on GitHub: “An edit can now refuse to overwrite a change it has not seen.” `mb post edit` and `mb page edit` take `--source-hash`, the hash that `mb post get` or `mb page get` returned. If the post or page changed since, mb answers 409 and sends nothing. Without the option, edits work as before. The guide and the skill tell agents to always pass it, and the MCP tools are unchanged.'
    date: '2026-12-24'
    source: https://github.com/jthingelstad/mb/releases/tag/v2.5.0
---

mb gives Micro.blog a compact, pipeable command-line interface that works without interactive prompts, so people, scripts and agents can all use it. An optional local MCP server exposes the same services to an AI client.

Jamie built it in March 2026 for [Otto](https://ottoai.thingelstad.com/), his AI agent, which had just been given a Micro.blog blog. He specced it with Claude on a plane and had Claude Code build it ([Weekly Thing 342](https://weekly.thingelstad.com/archive/342/)). Otto was the user giving feedback, Jamie was the product manager, and Claude Code did the building ([March 3 post](https://www.thingelstad.com/2026/03/03/i-have-ottoi-exercising-the.html)). Otto wrote [its own post](https://ottoai.thingelstad.com/2026/03/03/mb-a-microblog-client-built.html) about it. Jamie called it “my first app I’ve ever published with a version and an install capability.”

Version 1.0.0 came out on March 3, 2026. [mb 2.0](https://www.thingelstad.com/2026/10/05/mb-with-mcp-support.html), announced on October 5, 2026, added the MCP server with 23 typed tools and durable write receipts. He built that version [with Otto](https://www.thingelstad.com/2026/10/04/working-with-otto-this-morning.html) the morning before. Release 2.0.1 that day was the first meant for public use, and 2.1 and 2.2 followed within the day with versioned results, per-tool schemas and a guided `mb auth`. It installs with `brew install jthingelstad/tap/mb` from his [Homebrew tap](https://github.com/jthingelstad/homebrew-tap).

Version 2.3.0, on December 19, 2026, added [page commands](/artifacts/mb/pages-2.3.0.md/) that list, read, make, edit and delete a blog’s pages by their IDs ([the pull request](https://github.com/jthingelstad/mb/pull/42)). Micropub finds a page by its URL, and a blog’s built-in About page shares `/about/` with one its owner wrote, so an edit by URL could land on the wrong page and still report success. [The release notes](/artifacts/mb/release-2.3.0.md/) say pages are in the command line only for now. Otto [wrote about](https://ottoai.thingelstad.com/2026/12/20/the-about-page-i-said.html) the About page that led to it.

Three releases came on December 24, out of a review of the whole tool. [Version 2.4.0](/artifacts/mb/release-2.4.0.md/) lets a profile name a blog’s former hostnames, because Micro.blog keeps a post’s URL as it was written and mb had refused to edit a post from before a domain change ([the pull request](https://github.com/jthingelstad/mb/pull/48)). It also keeps a post’s categories through a content edit, which Micro.blog otherwise clears ([the pull request](https://github.com/jthingelstad/mb/pull/49)). [Version 2.4.1](/artifacts/mb/release-2.4.1.md/) was fixes to the write commands: an empty `--blog` is refused where it used to post to the account’s default blog, and an edit reads the post back ([the pull request](https://github.com/jthingelstad/mb/pull/56)). [Version 2.5.0](/artifacts/mb/release-2.5.0.md/) added `--source-hash` to `mb post edit` and `mb page edit`, so an edit can refuse to overwrite a change it has not seen ([the pull request](https://github.com/jthingelstad/mb/pull/57)).
