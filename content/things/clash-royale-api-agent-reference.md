---
title: Clash Royale API Agent Reference
summary: 'Agent-first documentation of how the Clash Royale API actually behaves, with observed response shapes, quirks, and every game mode.'
collection: Games
status: active
url: https://github.com/jthingelstad/cr-agent-api-docs
started: '2026-03'
topics:
  - agents
  - play
sources:
  - kind: github
    repository: jthingelstad/cr-agent-api-docs
    role: implementation
connections:
  - to: elixir
    label: supplies game reference data to
    detail: Elixir’s deck archetype labels and card roles come from data files in the reference.
    source: https://elixir.poapkings.com/docs/archetypes
artifacts:
  - file: llms.txt
    title: 'The file an agent reads first'
    caption: 'The reference’s llms.txt, as it stood on December 27, 2026. It says the repository documents the public Clash Royale API for coding agents and automation, and that it is an unofficial fan reference, not affiliated with or endorsed by Supercell. It points to an index, an agent guide, machine-readable files of endpoints, game modes, card roles and deck names, nine endpoint documents and ten model documents. Seven notes for agents close it, among them to URL-encode a tag so that #ABC becomes %23ABC, to treat absent and null fields differently, and to prefer observed live behavior over assumptions from the official Swagger UI.'
    date: '2026-12-27'
    source: https://github.com/jthingelstad/cr-agent-api-docs/blob/95d37ea/llms.txt
  - file: detect-battle-winner.md
    title: 'Who won a battle'
    caption: 'A recipe, whole, as corrected on December 27, 2026. A battle log entry has no winner field, so the recipe gives an order to look in: boatBattleWon when it is there; then the sign of the first team entry’s trophyChange, but only when it is not zero and the two sides moved in opposite directions, because Path of Legends takes rating from both players for a draw; then the crowns of each side; and otherwise the outcome is unresolved. In a 2v2 battle the first team entry still serves, since both teammates share the result.'
    date: '2026-12-27'
    source: https://github.com/jthingelstad/cr-agent-api-docs/blob/95d37ea/recipes/detect-battle-winner.md
  - file: verify-a-claim.md
    title: 'Verify a claim before you write it down'
    caption: 'A recipe, whole. It shows the reference’s probe tool, crprobe, surveying every week the API still remembers before a rule is added, reading what the API returns now, telling a bad key from a blocked network, and recording a season roll unattended. A survey prints a verdict and the rows behind it, and a rule with no evidence in range is reported as unproven, not confirmed. A change on a schedule comes back as a window with bounds, to be written into the docs as bounds. An observed value is then added to a validator, so a later rewrite cannot drop it.'
    date: '2026-12-27'
    source: https://github.com/jthingelstad/cr-agent-api-docs/blob/95d37ea/recipes/verify-a-claim.md
---

This is not a thin endpoint list. Jamie wrote it for LLM agents, coding agents, and API clients that need to know how the API really behaves: endpoint-by-endpoint notes on parameters, pagination, caching, and errors, field-level models drawn from live responses, the endpoints that are broken, disabled, or removed, and the game modes beyond Trophy Road, so an agent doesn’t treat one ladder as the whole game. Machine-readable files cover the mode taxonomy, card roles, and deck names.

It started inside [Elixir Bot](https://github.com/jthingelstad/elixir-bot) as cr-api-docs. In March 2026 Codex read it and used it to [suggest a feature](https://www.thingelstad.com/2026/03/10/automatic-programming-speed.html) for tracking ladder and Path of Legend momentum. Then it became a public repository of its own. The copies he had kept inside other projects drifted, so he removed them, and now [Elixir](https://github.com/jthingelstad/elixir-mcp/blob/main/AGENTS.md) and Elixir Drop treat this one repository as the truth about the Clash Royale API.

Its [agent guide](https://github.com/jthingelstad/cr-agent-api-docs/blob/main/AGENTS.md) asks any agent that gets surprised by the live API to write the finding down here, after [checking the claim](/artifacts/clash-royale-api-agent-reference/verify-a-claim.md/) with a live probe tool. The docs build guards the observed enum values, so a later rewrite can’t quietly drop them. On December 27 [its rule for who won a battle](/artifacts/clash-royale-api-agent-reference/detect-battle-winner.md/) was corrected: the sign of a trophy change is trusted only when the two sides moved in opposite directions ([the pull request](https://github.com/jthingelstad/cr-agent-api-docs/pull/44)). It is an unofficial fan reference under Supercell’s Fan Content Policy.
