---
title: Elixir Discord
summary: 'An open-source Discord bot any Clash Royale clan could run, from September to November 2026. Every fact it stated came from an Elixir MCP tool call.'
collection: Games
status: retired
url: https://github.com/jthingelstad/elixir-mcp-discord
started: '2026-09'
ended: '2026-11-23'
topics:
  - agents
  - mcp
  - play
sources:
  - kind: github
    repository: jthingelstad/elixir-mcp-discord
    role: implementation
connections:
  - to: poap-kings
    label: was the Discord agent for
    detail: POAP KINGS ran an instance of the bot as its clan agent in Discord, answering members from Elixir’s record.
    source: https://poapkings.com/elixir/
---

Elixir Discord was a Discord bot for a Clash Royale clan with no local game database, no Clash Royale API key, and no fallback. It connected to [Elixir](https://elixir.poapkings.com/) as that clan’s agent, and every fact it stated came from an MCP tool call it had made moments earlier. There was no clan baked into the repository. A clan pointed it at its own agent key, Claude key, and Discord channels. No fork, no code to edit.

Why that rule: [“That project is an experiment to see how an agent performs with an MCP backend. The agent is 100% tool calling.”](https://thingelstad.xyz/interviews/session-9/#q67) What it cost was the catch: [“The biggest issue is cost. Those more advanced models aren’t free to use, and an answer can take a number of tool calls.”](https://thingelstad.xyz/interviews/session-9/#q67)

Its behavior was a set of routines, each one a Markdown file that paired a trigger with a prompt and a destination. A routine could answer whoever spoke in a channel, post when Elixir’s timeline recorded a join, a departure, or a standout session, fire on a game clock boundary like the end of a war day, or run on a schedule. The record was the trigger, not the calendar.

Jamie started it in September 2026, and its first release, [v0.3.0](https://github.com/jthingelstad/elixir-mcp-discord/releases/tag/v0.3.0), came on September 15. When he retired Elixir Bot on September 26, 2026, this bot [took over its Discord role](https://github.com/jthingelstad/elixir-bot) for POAP KINGS. Any other clan could run its own copy as [an agent of its own](https://elixir.poapkings.com/examples/discord).

Jamie retired it on November 23, 2026. The [repository](https://github.com/jthingelstad/elixir-mcp-discord) is archived, and the code is still there to read.
