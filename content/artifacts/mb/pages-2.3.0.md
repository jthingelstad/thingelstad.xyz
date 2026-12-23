**Pages** (selected destination, addressed by ID)

```text
mb page list                          IDs, menu and built-in flags; marks pages sharing a URL
mb page get ID
mb page new --title TITLE --content TEXT|- [--no-nav] [--operation-id ID]
mb page new --file PAGE.md            First # heading is the title
mb page edit ID [--title T] [--content TEXT|-] [--file F] [--nav|--no-nav] [--operation-id ID]
mb page delete ID [--operation-id ID]
```

Pages use Micro.blog's XML-RPC API because Micropub finds a page by its URL, and two pages can share one: the built-in About page and an About page you wrote both live at `/about/`. Built-in pages (About, Archive, Photos, Replies) generate their own text, so only `--nav`/`--no-nav` changes them; deleting one removes its menu link.
