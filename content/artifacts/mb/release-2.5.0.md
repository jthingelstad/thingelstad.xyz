Install or upgrade with `brew install jthingelstad/tap/mb` (or `brew upgrade mb`).

An edit can now refuse to overwrite a change it has not seen.

- **`mb post edit` and `mb page edit` take `--source-hash`.** Pass the `source_hash` from `mb post get` or `mb page get`. If the post or page changed since, `mb` answers 409, sends nothing and leaves the operation ID unused. A malformed hash is refused, not ignored. Without the option, edits work as before.
- **`mb page get` returns `source_hash`,** which covers the page's title, text and menu entry.
- **`mb guide` and the `mb-cli` skill tell agents to always pass it.** The MCP tools are unchanged.


