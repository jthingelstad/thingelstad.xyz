Install or upgrade with `brew install jthingelstad/tap/mb` (or `brew upgrade mb`).

Fixes from a review of the write commands. No new commands or settings.

- **An empty `--blog` is refused.** `mb --blog "$BLOG" post new ...` with `BLOG` unset posted to the account's default blog. It now stops before any request, for `mb mcp` too.
- **`mb post edit` reads the post back.** Micro.blog can accept an update and drop or clear a field. The result now says `verified` and names any `mismatched_fields`, as page edits do.
- **`mb post reply` goes only to the post that was named.** A number at the end of another site's URL was taken as a micro.blog post ID. The author's mention is now matched as a whole username, so a reply to `@jam` that starts `@jamie` keeps the mention it needs.
- **A process killed while saving a receipt no longer blocks later writes.** The state file recovers on the next read.
- **Saving a checkpoint cannot lose the token.** A config with a top-level `token` beside a `[section]` lost it. Emoji in a value no longer make the file unreadable, and two `mb` processes no longer undo each other's changes.
- **A timeout before anything was written says `not_applied`,** not `unknown`.
- **`mb poll` reads every new post.** It read one page of 50 and skipped the rest. It now pages back to its cursor, at most ten pages, and marks the event `truncated` past that.
- **`mb inbox` finds new mentions by feed order.** IDs are not in order, so a newer mention with a smaller one was hidden. When the saved mention has left the recent feed, the result says `anchor_missing` and `--advance` is refused; `mb inbox --all --advance` starts from the newest.
- **`mb follow jamie@example.social` follows that handle,** not `example.social`.
- **Text keeps its first line's indentation** when read from a file or stdin, a byte order mark no longer hides a file's title, and `<https://...>` links show in listings.
- **After `--`, everything is content,** and a page or post ID that cannot exist is an error, not a traceback.

