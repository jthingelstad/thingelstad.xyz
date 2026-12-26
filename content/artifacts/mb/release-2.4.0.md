Install or upgrade with `brew install jthingelstad/tap/mb` (or `brew upgrade mb`).


- **Posts under a blog's former hostname.** Micro.blog keeps a post's URL as it was written, so posts from before a domain change stay under the old hostname, and `mb` refused to edit them as not the selected blog. A profile's `former_hosts` list (or `MB_FORMER_HOSTS`) names those hostnames. CLI only, for blogs hosted at the root of a domain, and never a hostname another of the account's blogs answers on.
- **A content edit keeps the post's categories.** Micro.blog clears a post's categories when an update replaces only its content. `mb post edit` now sends the categories the post already has, unless `--category` names new ones.
- **Slugs match whole path segments.** `mb post get 1.html` could return `.../11.html`. A slug now matches on a path boundary, a slug that names more than one post is refused, and only http(s) URLs pass through.
- **`mb poll` is bounded.** It waits between 1 and 3600 seconds whatever the server sends, asks for at most 50 posts, exits 1 on a refused token instead of repeating forever, reports a failed timeline read, and stamps each event with `schema_version`.
- **Usernames cannot name another API path.** A username with a slash, backslash, `?`, `#`, `%` or a space is refused before anything is sent. Fediverse and Bluesky names pass unchanged.
- **`--human` prints remote text literally.** Post text, user names, URLs and API error text no longer go through Rich markup, so a post cannot draw a link that points somewhere other than it says.
- **Guided `mb auth` drops a blog the new account does not have.** A profile moved to another account no longer keeps pointing at the first account's blog.
- **A non-numeric checkpoint is a config error,** not a traceback.
- **Docs and help.** The uv install command is the form uv accepts (`uv tool install 'mb[mcp] @ git+...'`). Help says what `whoami`, `timeline check` and `page edit --file` really do, every `--count` and `--alt` has help text, and `mb guide` covers pages, account commands, poll and the timeline subcommands.
- **Live smoke** runs on a dedicated test blog and refuses to start against any other. The full suite now runs `mb blogs` and requires `mb poll` to print at least one event.

