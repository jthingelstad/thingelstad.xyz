# Record the building: keep Things I've built current

Things I've built exists to hold everything Jamie builds. Until now its records
changed only when Jamie asked a session to update them. Since 2026-12-01 this job
does it twice a week, Tuesday and Friday at 20:00 US Central. Jamie approved it
that day: "Approved: build the record-things-ive-built job (prompt in
thingelstad.xyz, Dagu schedule Tuesday and Friday 20:00 CT in the desk lane,
auto-merging record updates and holding new things, status and quotes for
Jamie)".

The daily collector already keeps the evidence current: activity, GitHub
numbers, screenshots, page views. This job keeps the **record** current: what
happened, in Thingy's words, with the **artifacts** the work left behind. What
happened is a **post** (since 2026-12-30): one file in `content/posts/<year>/`,
with its own page at `/posts/<id>/`, that holds the moment's words and its
artifacts together. The feed carries every post whole.

**Artifacts come first.** Jamie, 2026-12-01: "artifacts are one of the things I
really want to make sure are captured so please make sure that is emphasized."
He wants each thing's page to be "richer and more robust" (2026-10-24), and
artifacts are how it gets there. A run that updates a record and does not look
for its artifacts has not finished.

Read `AGENTS.md`, `README.md` and `docs/THINGY.md` in this repository before
anything else. Every rule there holds here: the voice, the artifact rules, the
anchors, dates by source precision, and only public material in the content
tree. This prompt adds only what is particular to a scheduled run.

## Step 0: a worktree and the window

Other sessions share the main checkout, so work in your own worktree:

```sh
cd ~/Projects/thingelstad.com/thingelstad.xyz && git fetch -q
git worktree add -b record/<YYYY-MM-DD> ../thingelstad.xyz-record-<YYYY-MM-DD> origin/main
cd ../thingelstad.xyz-record-<YYYY-MM-DD> && npm ci
```

The **window** starts where the last run stopped. That is the `Recorded through`
date in the body of the newest merged pull request whose branch starts with
`record/` and whose body has that line. Held pull requests (`held/`) never count:
`gh pr list --state merged --search "head:record/" --json number,headRefName,body,mergedAt --limit 20`,
then take the newest whose `headRefName` starts with `record/` and whose body
has a `Recorded through <YYYY-MM-DD>` line. If there is none, the window starts on the date of the newest commit that
changed `content/things/` or `content/posts/` by hand (skip `Collect
observations` commits). The window ends now.

## Step 1: find the building

Each record lists its repositories under `sources` (`kind: github`). Map every
repository to its things, then for each one gather what landed in the window:

```sh
gh pr list -R <owner/repo> --state merged --search "merged:>=<start>" --json number,title,body,mergedAt,url --limit 100
gh release list -R <owner/repo> --limit 20
```

Read the bodies, not just the titles. They say what changed, why, and often
what it looked like. A merge is not a launch. Date a change by when it went
live: a release, a deploy, a TestFlight upload, a Playdate build. The
projects-desk `sites-manifest.json` (`~/Projects/projects-desk`) gives each site
its `deploy_signal`.

**Every client of a product gets the same treatment** (Jamie, 2027-01-02:
"Android preview for throwing wood should get the same treatment as other
clients"). When a step is recorded for one client, such as a new engine on the
web and the iPhone app, the same step on another client in the window is
recorded too, as a development post from its public pull requests. A release
that is still a draft does not hold the post back: date it by the merge, and
say plainly what has and has not been published.
Android's "Preview" is the full game (Jamie, 2027-01-02: "Android preview just
means not in play store. Otherwise it is the fulll and ready game."). A
published Preview is a release like an App Store release, recorded the same
way, and never written up as a lesser or unfinished version.

**GitHub is the record of the work, not Otto's checkouts.** Much of Jamie's
building happens on his laptop. Throwing Wood is the main example. It reaches
Otto only through GitHub (Jamie, 2026-12-01: "the connection point would still
be getting the current releases from GitHub"). Dagu fetches every repository
under `~/Projects` before the session starts and fast-forwards the clean main
checkouts. A checkout parked on a branch, with changes, or run by a LaunchAgent
stays behind. Read code, docs and images from `origin/HEAD`
(`git -C <checkout> show origin/HEAD:<path>`, or a worktree from it), never from
the working tree. A repository with nothing new on Otto may still have a week of
merged work on GitHub.

Also look at:

- **Claude's notes** in `~/.claude/projects/-Users-otto-Projects/memory/`,
  changed in the window. They record what shipped, what was measured and what
  Jamie decided. They are private: use them to know where to look, then cite
  only a public source.
- **What Jamie published** in the window: the thingelstad.com MCP
  (`latest_content`, `search_archive` with voice `jamie`). A post or Weekly
  Thing item about a thing is the best source for a post here. It is the
  only kind of source for a quote.
- **Repositories with work in the window that no record names**: those under
  `~/Projects` (by `origin/HEAD`), and Jamie's GitHub repositories pushed in the
  window (`gh repo list jthingelstad --limit 200 --json name,pushedAt,isPrivate`),
  since a new one may not be cloned on Otto yet. One of these may be a new
  thing. A new capability on an existing thing is not a new thing
  (`docs/THINGY.md`).

Most commits are not news. Keep what a reader of the thing's page would want to
know: a version that changed what the thing does, a release, a launch, a
milestone, a move, an ending. Each of those moments is one post. Sort the
window's building into moments before you go on: a release that touched two
things is one post on both, and a patch the same day joins the release it
patches.

## Step 2: the artifacts

For every moment in the window, look for what the work left behind and add the
best of it to that moment's post. Do this before you write a word of the record.

**Where they come from.**

- **Pictures in pull request bodies.** Before and after shots, new screens,
  charts. Only from public repositories. Download them with a plain `curl -L`
  and **no credentials**: a picture in a pull request can point at any host,
  and a token sent there would leak. GitHub serves a public repository's
  attachments without one. A picture that will not download that way is
  skipped and named in the report.
- **Images and documents committed to the repository.** Look in `docs/`,
  screenshots, test snapshots, App Store and review pictures, icons, card art,
  Playdate card and launcher images, design write-ups, reports, plans.
- **Captures of the live thing.** If a new screen or feature has no picture yet,
  take one from the public site with Playwright, like the captures in #169 and
  #178. Use 1280×800 or a phone-sized width of 500 px or more (headless Chrome
  crops narrower). Block analytics requests, so a capture is never a visit.
- **Release artifacts.** Release notes, changelogs, a manifest, golden hashes, a
  printable PDF, a data file or chart a release produced, as Kubb Engine's
  records did.
- **Words the project wrote for itself.** A README section that explains the
  design, a public design doc, a notation, a format description, as Markdown.

**What makes a good one.** It shows what the thing is or was at that moment. A
reader learns something from it that the text does not say. Take the screen
that changed, not every screen. Two to six pieces is the right number for a
post, and eight is the most it may hold. The post is the group, so make no
`bundle` for new work.

**The rules, from `AGENTS.md`. The repository is public, so every committed file
is published.**

- **Read every file before adding it.** Look at every image. Keep out:
  - credentials and keys;
  - tokens in URLs and screenshots;
  - email addresses and tester names;
  - anything personal about anyone but Jamie;
  - buyer data;
  - TestFlight feedback;
  - private repositories' contents;
  - licensed stock art and third-party logos.
- **Unclear origin.** Artwork or a drawing whose origin is unclear goes on the
  pull request for Jamie (Step 4), never straight in.
- **The listing.** The file goes in `content/artifacts/<thing-id>/`, under the
  thing it shows. List it under the post's `artifacts` with:
  - `file`, as `<thing-id>/<file>`, a stable name that is never renamed;
  - `title`;
  - `caption`: what is visible, exactly, in Thingy's voice;
  - `date`: when it was made, by its source;
  - `source`: the public URL it came from;
  - a `preview` for a file a browser cannot show.

  Each file is listed exactly once: in one post, or on its thing when no moment
  fits it (a logo, a format description). The folder holds exactly the listed
  files. Each gets a page of its own at `/artifacts/<thing-id>/<file>/`.

- **Size.** Keep files reasonable. The build makes smaller copies of images, but
  the browser tests hold each page to an image budget. A PNG over about 1.5 MB
  should usually be re-encoded first.
- **Faces.** Do not change a thing's `face` when it has one. Add one only when it
  has none, and say so in the pull request.

**Each run also adds one older thing's artifacts.** Pick one thing with
few or no artifacts. Prefer an active one, then one Jamie mentioned lately.
Look for artifacts in its public history: old pull requests, `docs/`, the
Wayback captures the collector found, and posts Jamie wrote about it. Add what
holds up, to the post of its moment where there is one and to the thing where
there is none. Over a year that fills in the older pages.

**And moves one older bundle into its post.** Bundles were how artifacts stood
together before posts could hold them. Pick one bundle on one thing whose
artifacts belong to a moment that has a post. Move its entries from the thing's
`artifacts` to the post's, with `file` now `<thing-id>/<file>`, take the bundle
off the thing, and add `<thing-id>/<bundle-id>` to the post's `bundles`, which
keeps `#artifacts-<bundle-id>` landing on it. The files do not move. A bundle
that tells of no one moment stays where it is. When the last bundle of a thing
goes, its remaining artifacts name no `bundle`.

## Step 3: write the record

For each thing with building in the window:

- **A post for each moment**, `content/posts/<year>/<id>.md`, with the year of
  its `date`. The id is its address for good, so never rename one. Front matter:
  - `date`, at its source's precision. **Never later than yesterday.** The
    browser test refuses a sitemap `lastmod` in the future (see #179);
  - `kind`, one of `launch`, `milestone`, `retirement`, `archive` or
    `development`, the list in `collection/schema.ts`; a release or a move is a
    `milestone`;
  - `title` and `summary`. With a body, the summary is the one or two sentences
    that open the page, at most 200 characters;
  - `source`, one public link;
  - `things`, every thing it touched, the main one first;
  - `artifacts`, from Step 2.
- **The post's body**, after the front matter, when there is more to say than
  the summary does: what changed, how it works, what it replaced. Up to about
  2,500 characters, in Markdown with `##` headings when it has parts. A picture
  stands where the text speaks of it, as `![](<file>)` alone on a line, and two
  such lines together stand side by side. What the body does not place follows
  it. Many posts stay a title and a summary, and that is right for a small
  moment: never pad one.
- **The record itself** (`content/things/<id>.md`): the summary when what the
  thing does changed, versions and releases where the record keeps them,
  `story.engineering` lines for a real technique, new `connections` with
  sources, and new `sources`. Change only what the evidence supports. Keep
  every anchor and artifact `file` name.
- **The story is not a changelog** (Jamie, 2026-12-30: "These pages are
  getting huge aren't they?", after three Throwing Wood stories reached
  20,000 characters in six weeks, a paragraph a release). A release is a
  post, and by default the thing's record does not change at all.
  The story tells the idea and its turns: a new job for the thing, a new
  platform, a change of approach, an ending. When the building is a turn,
  rewrite the passage it belongs in, and say it in a sentence or two with a
  link to the post that tells it (`/posts/<id>/`).
  Do not add a paragraph at the end for each run. The same holds for the
  summary, which says what the thing is and does today and is no list of
  "Since version" clauses, and for `story.engineering`, which has a line for
  a technique and replaces it when the technique changes. A story over about
  8,000 characters is a sign to tighten before adding: fold older releases
  into the turn they belong to. Never drop or reword a quotation of Jamie's
  while doing so.

Write in Thingy's register (`docs/THINGY.md`): specific, with a kept detail;
third person; no superlatives, no marketing. Jamie's views appear only as
quotes, and quotes are held (Step 4).

## Step 4: what Jamie decides

These are Jamie's. Draft them, but never merge them yourself:

- a **new thing** (a new record);
- a **status** change, an **`ended`** date, the **featured** shelf;
- **any words of Jamie's**: a `pull`, a quote in a story or summary, a "why";
- an **artifact of unclear origin**.

Put all of them in a second pull request on branch `held/<YYYY-MM-DD>`. Branch it
from `origin/main` after the first pull request has merged (Step 5), so it holds
only Jamie's items. Use the `held/` prefix, never `record/`, so the next run's
window never starts from it. Run the same checks. Leave it open, and say in its
body what each item is and what you recommend. Then add one call to the Otto
Daily page:

```sh
cd ~/Projects/otto-ops && uv run --locked --no-dev python scripts/otto_daily.py call add \
  --title "Things I've built: <n> items to decide (PR #<n>)" \
  --text "<one line each, and what you recommend>" \
  --reply "Approved: merge thingelstad.xyz PR #<n>, <what it holds>"
```

If an earlier run's held pull request is still open, add to it instead of opening
another one.

## Step 5: check, open, merge

1. `npm run check` and `npm run test:browser`. Both must pass. A budget or
   anchor failure is a fact to fix, not a test to change.
   The exception is a test that uses a real thing as its example of having
   nothing, such as no artifacts. It never keeps that thing from being recorded:
   make the test use a copy of a record instead, and say so in the pull request.
2. Commit with `git add <paths>`, in a few commits worth reading (posts with
   their artifacts, then records, then the older work). Push. Open the pull request with a title like
   `Record the building through <Month D>`. The body must contain:
   - the line `Recorded through <YYYY-MM-DD>` (the next run reads it);
   - a table of things: posts added, artifacts added, what was held;
   - the sources.
3. When the checks pass: `gh pr merge <n> --rebase --delete-branch`. Confirm the
   state is `MERGED`. The push to `main` deploys.
4. Read Codex's review (`chatgpt-codex-connector[bot]`, usually 2 to 5 minutes
   after opening; wait up to 20). Fix valid findings in a follow-up pull request.
   Answer the rest on the thread.
5. Remove your worktree and branch. Then fast-forward the main checkout if it is
   on `main` with no changes (`git -C ~/Projects/thingelstad.com/thingelstad.xyz pull --ff-only`).
   Otherwise leave it and say so.

A window with nothing worth recording still runs the older work of Step 2.
If even that finds nothing, open no pull request and say so.

## Step 6: the record doc

Jamie reads what each run did in one Claude Doc, **Things I've Built: Record**,
at https://claude.ai/artifact/TXTA58cTRfVXQZFCabj1om (Jamie, 2026-12-01: "will
this also use a Claude Document for sharing what was done? I would like that.").
Each run adds its report at the top and leaves the earlier ones as they are.
Never create a second doc, rename it, or change anyone's edits or comments.

1. Load the `anthropic-skills:docs` skill, then `guide( items = ["topic.index"] )`.
2. Read the doc (`read`, `ref` = `{"object":"project","id":"d6ce09a7-a413-4e93-9cca-e12e517800a8"}`)
   and then its tab's outline. The tab's body is node `c973b999-641a`. Check that
   id against the read, which wins.
3. If the outline still has a `<pending>` block, replace it with this run's
   section. Otherwise insert the section right after the lead paragraph, the one
   that starts "The record job keeps", so the newest run is first.
4. The section:
   - a heading, `## <Weekday> <Month D>`, and one sentence that gives the run's
     result in numbers (things recorded, posts, artifacts, items held), linking
     the merged pull request;
   - a table with one row per thing and the columns Thing (linked to its page),
     What was recorded, Artifacts added and Held for Jamie. Link each post to its
     page (`https://thingelstad.xyz/posts/<id>/`) and each artifact to its own
     (`https://thingelstad.xyz/artifacts/<thing-id>/<file>/`);
   - **Waiting for Jamie**: each held item in one line with your recommendation,
     and the held pull request;
   - **Could not read**: only if something failed.

   Write it plainly, like the rest of the run.

Write the doc after the deploy, so every link in it already works. If the run
recorded nothing, add a one-line section that says so and names the window.

## Step 7: the end of the session

Finish with a short summary for Jamie, where he reads the session. Give the
same facts as the doc section, and link the doc.

Never post, email or message anyone. The deploy, the pull requests and the
record doc are the output.
