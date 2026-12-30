// The sitemap's <lastmod> for every page: when the page's content last really changed, never when it was built.
// A thing's page changes when its record or artifacts change (the newest commit touching content/things/<id>.md
// or content/artifacts/<id>/), when a post about it is dated or edited, and when its newest evidence is (the
// latest commit, publication or page change the page shows). A page that lists things (the front page, /things/,
// search, /years/, /artifacts/) changed when the newest of them did, or when its own file did (featured.yaml,
// topics.yaml). A year's page changed with its posts, its things and its newest activity.
// Daily counters (page views, stars) are not counted: they move every collection and are not the page's content.
import { execFileSync } from 'node:child_process';
import { toInstant, type SiteModel } from './site.ts';

// The commit date of a content file, as an instant, or null when git has none (a file not yet committed).
export type FileDate = (path: string) => string | null;

// The newest commit date of every file under content/, and of the pages written by hand under site/ (the about
// page), from one `git log` pass. A shallow clone would date every
// file by its one commit, so it is refused: CI checks out the full history (fetch-depth: 0).
export function gitFileDates(root = process.cwd()): FileDate {
  const git = (...args: string[]) => execFileSync('git', args, { cwd: root, encoding: 'utf8', maxBuffer: 64 << 20 });
  if (git('rev-parse', '--is-shallow-repository').trim() === 'true')
    throw new Error('The sitemap dates pages by their git history; fetch the full history (fetch-depth: 0).');
  const dates = new Map<string, string>();
  let current = '';
  for (const line of git(
    'log',
    '--format=@%cI',
    '--name-only',
    '--no-renames',
    '--',
    'content',
    'site/about.njk',
    'site/all.njk'
  ).split('\n')) {
    if (line.startsWith('@')) current = line.slice(1);
    else if (line && !dates.has(line)) dates.set(line, current); // newest first, so the first date is the latest
  }
  return (path: string) => {
    if (dates.has(path)) return dates.get(path) ?? null;
    let newest: string | null = null; // a folder: its newest file
    for (const [file, date] of dates) if (file.startsWith(`${path}/`)) newest = latest([newest, date]);
    return newest;
  };
}

// W3C datetime in UTC, to the second. A date with no time (YYYY, YYYY-MM, YYYY-MM-DD) is noon UTC of its start,
// as the feeds have it.
export function w3c(date: string) {
  const instant = /^\d{4}(-\d{2}){0,2}$/.test(date) ? toInstant(date) : date;
  const ms = Date.parse(instant);
  if (Number.isNaN(ms)) throw new Error(`Not a date: ${date}`);
  return new Date(ms).toISOString().replace(/\.\d{3}Z$/, 'Z');
}
function latest(dates: (string | null | undefined)[]): string | null {
  let best: string | null = null;
  for (const date of dates) if (date && (!best || Date.parse(w3c(date)) > Date.parse(w3c(best)))) best = date;
  return best;
}

export type SitemapEntry = { loc: string; lastmod: string };

// Every page the header links, then each thing and topic. /search/ lists every thing without JavaScript, so it is
// a page worth indexing; its filtered addresses (?status=...) are the same page and stay out.
export function sitemapEntries(model: SiteModel, fileDate: FileDate): SitemapEntry[] {
  // A story's file dates every page that shows the story: its own page, the thing pages that name it, and the
  // front page's cards.
  const storyFileDates = new Map(model.stories.map((story) => [story.id, fileDate(`content/stories/${story.id}.md`)]));
  // An interview's file dates its page and the thing pages that point at its questions.
  const interviewFileDates = new Map(
    model.interviews.map((item) => [item.id, fileDate(`content/interviews/${item.id}.md`)])
  );
  const postFile = ({ id, date }: { id: string; date: string }) =>
    fileDate(`content/posts/${date.slice(0, 4)}/${id}.md`);
  const thingDates = new Map(
    model.things.map((thing) => [
      thing.id,
      latest([
        fileDate(`content/things/${thing.id}.md`),
        fileDate(`content/artifacts/${thing.id}`),
        thing.latest?.date,
        ...thing.posts.flatMap((post) => [post.date, postFile(post)]),
        ...thing.stories.map((story) => storyFileDates.get(story.id)),
        ...thing.interviews.map((item) => interviewFileDates.get(item.id))
      ])
    ])
  );
  const allStories = latest([...storyFileDates.values()]);
  const allThings = latest([...thingDates.values()]);
  const posts = latest([fileDate('content/posts'), ...model.posts.map((post) => post.date)]);
  const activity = latest([
    ...model.activity.days.map((day) => day.last),
    ...model.activity.weeks.flatMap((week) => week.things.map((thing) => thing.last))
  ]);
  // A year's page shows its things' titles and summaries, its posts, and its weeks.
  const yearDates = model.years.map((item) => ({
    page: item.page,
    date: latest([
      fileDate(`content/posts/${item.year}`),
      ...item.posts.map((post) => post.date),
      ...[...item.started, ...item.ended, ...item.already].map((thing) => fileDate(`content/things/${thing.id}.md`)),
      ...item.weeks.flatMap((week) => week.things.map((thing) => thing.last))
    ])
  }));
  const storyDates = model.stories.map((story) => ({
    page: story.page,
    date: latest([storyFileDates.get(story.id), ...story.cast.map((thing) => thingDates.get(thing.id))])
  }));
  // An interview's page shows its transcript and notes and its cast's titles, so only those files date it. A cast
  // thing's activity and posts are not on the page and do not.
  const interviewDates = model.interviews.map((item) => ({
    page: item.page,
    date: latest([
      interviewFileDates.get(item.id),
      ...item.cast.map((thing) => fileDate(`content/things/${thing.id}.md`))
    ])
  }));
  const pages: [string, string | null][] = [
    ['/', latest([allThings, allStories, fileDate('content/featured.yaml')])],
    ['/things/', latest([allThings, fileDate('content/topics.yaml')])],
    ['/all/', latest([allThings, fileDate('site/all.njk')])],
    ['/years/', latest([allThings, posts, activity])],
    ...yearDates.map((item): [string, string | null] => [item.page, item.date]),
    ...(model.artifactSets.length
      ? [
          [
            '/artifacts/',
            latest([
              fileDate('content/posts'),
              ...model.artifactSets.flatMap(({ thing }) => [
                fileDate(`content/artifacts/${thing.id}`),
                fileDate(`content/things/${thing.id}.md`)
              ])
            ])
          ] as [string, string | null]
        ]
      : []),
    ['/search/', allThings],
    [
      '/about/',
      latest([
        fileDate('site/about.njk'),
        fileDate('content/things/things-ive-built.md'),
        ...interviewDates.map((item) => item.date)
      ])
    ],
    ...(storyDates.length
      ? [['/stories/', latest(storyDates.map((story) => story.date))] as [string, string | null]]
      : []),
    ...storyDates.map((story) => [story.page, story.date] as [string, string | null]),
    ...(interviewDates.length
      ? [['/interviews/', latest(interviewDates.map((item) => item.date))] as [string, string | null]]
      : []),
    ...interviewDates.map((item) => [item.page, item.date] as [string, string | null]),
    ...model.things.map((thing): [string, string | null] => [thing.page, thingDates.get(thing.id) ?? null]),
    ...model.artifactPages.map((thing): [string, string | null] => [
      thing.artifactsPage!,
      thingDates.get(thing.id) ?? null
    ]),
    // A post changes with its own file. An artifact's page changes with the file and the record that describes it.
    ...model.posts.map((post): [string, string | null] => [post.page, latest([postFile(post), post.date])]),
    ...model.artifacts.map(({ artifact, owner }): [string, string | null] => {
      const post = artifact.post && model.posts.find(({ id }) => id === artifact.post!.id);
      return [
        artifact.page,
        latest([fileDate(artifact.path), post ? postFile(post) : fileDate(`content/things/${owner.id}.md`)])
      ];
    })
  ];
  // Only a page with no dated source at all (uncommitted content in a local build) falls back to the build.
  return pages.map(([page, date]) => ({ loc: `${model.url}${page}`, lastmod: w3c(date ?? model.generated) }));
}

export function sitemapXml(entries: SitemapEntry[]) {
  return `<?xml version="1.0" encoding="utf-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries
    .map((entry) => `  <url><loc>${entry.loc}</loc><lastmod>${entry.lastmod}</lastmod></url>`)
    .join('\n')}\n</urlset>\n`;
}
