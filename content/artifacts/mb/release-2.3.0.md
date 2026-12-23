Install or upgrade with `brew install jthingelstad/tap/mb` (or `brew upgrade mb`).


- **Pages.** `mb page list/get/new/edit/delete` manage the selected blog's pages by ID through Micro.blog's XML-RPC page methods. Micropub finds a page by URL, and the built-in About page and a custom About page share `/about/`: an update by that URL can land on the built-in page and still report success. `mb page list` shows each page's ID, whether it is in the menu, whether it is built-in, and which pages share a URL. Edits merge into a fresh read, refuse pages of other blogs and the text of built-in pages, go through the usual write receipts, and read the page back (`verified`). CLI only for now.

