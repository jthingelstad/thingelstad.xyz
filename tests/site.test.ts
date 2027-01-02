import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { loadRegistry } from '../collection/load';
import { loadObservations } from '../collection/observations';
import {
  buildSiteModel,
  formatDate,
  screenshotAsset,
  siteUrl,
  toInstant,
  sticker,
  reach,
  reachThreshold
} from '../collection/site';
import { activityRss, jsonFeed, rssFeed, rssItems } from '../collection/feeds';
import { llmsFullText, llmsText, postMarkdown, thingMarkdown, thingsJson } from '../collection/records';
import { sparkline } from '../collection/charts';
import { parseTranscript } from '../collection/interviews';
import { splitFrontmatter } from '../collection/load';
import { llmsShapeProblems } from './llms-shape';
import {
  activitySummary,
  buildActivity,
  localDay,
  weekOf,
  whoBar,
  yearColumns,
  type ActivityThing
} from '../collection/activity';
import {
  websiteKey,
  type CommitEntry,
  type CommitLogObservation,
  type PublicationsObservation
} from '../collection/schema';
import { targets } from '../collection/collect';
import { connectionDiagram, connectionSource, phoneWidth } from '../collection/diagram';
import { parseSites, siteRef, sitesPath, stripUrls, withRef } from '../collection/sites';
import { sitesStrip, sitesStripAll } from '../collection/sites-strip';
import { sitemapEntries, sitemapXml, w3c } from '../collection/lastmod';
import { faceOf } from '../collection/site';
import type { SiteArtifact } from '../collection/posts';
import { imageJobs, keepsOriginal, picture, shareImage, widthsFor, type ImageSource } from '../collection/images';
import { writeImages } from '../collection/image-files';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { imageSize } from '../collection/artifacts';

const registry = await loadRegistry();
const observations = await loadObservations();
const now = new Date('2026-10-17T12:00:00Z');
const model = buildSiteModel(registry, observations, now);

test('dates keep the precision the source gave them', () => {
  assert.equal(formatDate('2005'), '2005');
  assert.equal(formatDate('2005-02'), 'Feb 2005');
  assert.equal(formatDate('2017-05-13'), 'May 13, 2017');
  assert.equal(toInstant('2012'), '2012-01-01T12:00:00Z');
  assert.equal(toInstant('2026-10'), '2026-10-01T12:00:00Z');
  assert.equal(toInstant('2026-10-13'), '2026-10-13T12:00:00Z');
  // A Central reader sees the day as written.
  const central = (date: string) =>
    new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Chicago' }).format(new Date(toInstant(date)));
  assert.equal(central('2026-10-25'), '2026-10-25');
  assert.equal(central('2026-01-15'), '2026-01-15');
});

test('the model keeps status as a decision and activity as evidence', () => {
  assert.equal(model.things.length, registry.things.length);
  for (const thing of model.things) {
    const source = registry.things.find((t) => t.id === thing.id)!;
    assert.equal(thing.status, source.status, 'status comes from the registry only');
    assert.equal(thing.page, `/things/${thing.id}/`);
    assert.equal(thing.markdown, `/things/${thing.id}.md`);
    assert.equal(thing.months.length, 12);
    for (const topic of thing.topicList) assert.equal(topic.page, `/things/?topic=${topic.id}`);
    if (thing.latest) assert.ok(thing.sources.some((s) => s.evidence.includes(thing.latest!)));
  }
  const weekly = model.things.find((t) => t.id === 'weekly-thing')!;
  assert.ok(weekly.latest, 'an observed thing has latest evidence');
  assert.ok(weekly.months.some((m) => m.count > 0));
  const unobserved = model.things.find((t) => t.id === 'reading-things')!;
  assert.equal(unobserved.latest, null);
  const total = model.statuses.reduce((sum, s) => sum + s.count, 0);
  assert.equal(total, model.things.length);
  assert.deepEqual(
    model.collections.flatMap((c) => c.things.map((t) => t.id)).toSorted(),
    model.things.map((t) => t.id).toSorted()
  );
});

test('inbound connections and posts are attached to the thing they concern', () => {
  const elixir = model.things.find((t) => t.id === 'elixir')!;
  assert.ok(elixir.inbound.some((edge) => edge.from === 'elixir-bot'));
  assert.ok(elixir.posts.every((post) => post.things.some((thing) => thing.id === 'elixir')));
});

test('the Markdown twin is valid front matter that carries the registry record', () => {
  const thing = model.things.find((t) => t.id === 'road-sign-math')!;
  const twin = thingMarkdown(thing);
  const { frontmatter, body } = splitFrontmatter(twin, 'twin') as {
    frontmatter: Record<string, unknown>;
    body: string;
  };
  assert.equal(frontmatter.id, 'road-sign-math');
  assert.equal(frontmatter.status, thing.status);
  assert.equal(frontmatter.started, thing.started);
  assert.equal(frontmatter.page, `${siteUrl}/things/road-sign-math/`);
  assert.ok(Array.isArray(frontmatter.sources));
  assert.ok(!JSON.stringify(frontmatter).includes('observation'), 'observations stay out of the twin');
  assert.match(body, /^# Road Sign Math/m);
  assert.ok(body.includes(thing.body.trim()));
});

test('llms.txt lists every thing and topic by its Markdown twin or page', () => {
  const text = llmsText(model);
  for (const thing of model.things) assert.ok(text.includes(`](${siteUrl}${thing.markdown}): `), thing.id);
  for (const topic of model.topics) assert.ok(text.includes(`](${siteUrl}${topic.page}): `), topic.id);
  const full = llmsFullText(model);
  for (const thing of model.things) assert.ok(full.includes(`id: ${thing.id}\n`), thing.id);
});

test('llms.txt keeps the shape the reference parser reads: prose above the first heading, links under each', () => {
  assert.deepEqual(llmsShapeProblems(llmsText(model)), []);
  // A thing whose title has brackets still makes one link: they turn into parentheses.
  const [first, ...rest] = model.things;
  const bracketed = llmsText({ ...model, things: [{ ...first, title: '[Draft] Thing' }, ...rest] });
  assert.ok(bracketed.includes('- [(Draft) Thing]('));
  assert.deepEqual(llmsShapeProblems(bracketed), []);
  // What the guard refuses: the old Featured intro under its heading, a second link, a ### heading, a heading in
  // the prose, a bracket in a name, a relative URL.
  const lines = (...body: string[]) => ['# Things', '', '> A summary.', '', ...body].join('\n');
  const ok = '- [Elixir](https://thingelstad.xyz/things/elixir.md): A service.';
  assert.deepEqual(llmsShapeProblems(lines('Prose is fine up here.', '', '## Featured', '', ok)), []);
  for (const bad of [
    lines('## Featured', '', 'The things I most want a visitor to see now.', '', ok),
    lines('## Things', ok.replace('A service.', 'See [mb](https://thingelstad.xyz/things/mb.md).')),
    lines('## Things', '', '### Agents', '', ok),
    lines('### Notes', '', '## Things', '', ok),
    lines('## Things', '', '- [Elixir [MCP]](https://thingelstad.xyz/things/elixir.md): A service.'),
    lines('## Things', '', '- [Elixir](/things/elixir.md): A service.'),
    lines('Only prose.')
  ])
    assert.notDeepEqual(llmsShapeProblems(bad), [], bad);
});

test('things.json carries the registry plus the latest observation per source', () => {
  const json = thingsJson(model);
  assert.equal(json.site, siteUrl);
  assert.equal(json.things.length, registry.things.length);
  const weekly = json.things.find((t) => t.id === 'weekly-thing')!;
  const github = weekly.sources.find((s) => s.kind === 'github')!;
  assert.equal(github.observation?.kind, 'github');
  const web = weekly.sources.find((s) => s.kind === 'website')!;
  assert.equal(web.observation?.kind, 'web');
  assert.equal(json.history.length, registry.posts.length);
  assert.ok(json.topics.every((topic) => Array.isArray(topic.things)));
  assert.doesNotMatch(JSON.stringify(json), /\/Users\/|localhost|127\.0\.0\.1|ts\.net/);
});

test('the featured shelf keeps its order, and tags links only to sites Tinylytics counts', () => {
  assert.deepEqual(
    model.featured.map(({ thing }) => thing.id),
    registry.featured
  );
  assert.deepEqual(thingsJson(model).featured, registry.featured);
  const text = llmsText(model);
  assert.ok(text.indexOf('## Featured') < text.indexOf('## Things'));
  const counted = (url: string) => ({
    kind: 'tinylytics' as const,
    url,
    observedAt: '2026-10-19T12:00:00Z',
    since: '2025-10-01',
    until: '2026-09-30',
    hits: 1,
    months: [{ month: '2026-09', count: 1 }]
  });
  const featured = ['release-notes', 'mb', 'things-ive-built'];
  const built = buildSiteModel(
    { ...registry, featured },
    [counted('https://notes.yourversionnumber.com'), counted('https://thingelstad.xyz')],
    now
  );
  const [notes, mb, here] = built.featured;
  assert.equal(notes.href, 'https://notes.yourversionnumber.com/?ref=xyz-featured');
  assert.equal(notes.cover, notes.href, 'no capture here, so the cover leads to the same place');
  assert.equal(mb.href, 'https://github.com/jthingelstad/mb', 'Tinylytics does not count GitHub');
  assert.equal(here.href, 'https://thingelstad.xyz/', 'this site never tags itself');
  assert.equal(buildSiteModel({ ...registry, featured: [] }, observations, now).featured.length, 0);
});

test('All Things lists every active thing with a website of its own, by collection, tagged where Tinylytics counts', () => {
  const live = model.live.flatMap((group) => group.things);
  const expected = registry.things
    .filter((thing) => thing.status === 'active' && thing.sources.some((source) => source.role === 'website'))
    .map((thing) => thing.id)
    .sort();
  assert.ok(expected.length, 'the registry has live things');
  assert.deepEqual(live.map((item) => item.thing.id).sort(), expected);
  assert.deepEqual(
    model.live.map((group) => group.name),
    model.collections.map((c) => c.name).filter((name) => model.live.some((group) => group.name === name)),
    'groups follow the collections'
  );
  for (const item of live) {
    assert.ok(item.href.startsWith(item.thing.url!), `${item.thing.id} links its own site`);
  }
  for (const group of model.live)
    assert.ok(
      group.things.every((item) => item.thing.filters.some((f) => f.name === 'collection' && f.value === group.slug)),
      `${group.name} links the /things/ filter its things carry`
    );
  for (const id of ['mb', 'redirector'])
    assert.ok(!live.some((item) => item.thing.id === id), `${id} has no website of its own`);
  assert.ok(!live.some((item) => item.thing.id === 'elixir-clan'), 'Elixir Clan is part of Elixir now, archived');
  // Each line is the name its site goes by over its tagline (Jamie, 2026-11-10).
  for (const item of live) {
    assert.ok(item.tagline, `${item.thing.id} has a tagline`);
    assert.equal(item.name, item.thing.site_name ?? item.thing.title);
  }
  const named = (id: string) => live.find((item) => item.thing.id === id)!;
  assert.equal(named('thingy').name, 'Ask Thingy');
  assert.equal(named('thingy-model').name, 'Meet Thingy');
  // The address, whatever its tag. The link gains ?ref=xyz-all the day the collector first has Tinylytics numbers for
  // a site, so pinning the whole link failed every daily collection from 2026-11-21, when Meet Thingy got its own.
  // The tag itself is checked below, against observations the test makes.
  const address = (href: string) => new URL(href).origin + new URL(href).pathname;
  assert.equal(address(named('thingy-model').href), 'https://thingy.thingelstad.xyz/');
  assert.equal(named('road-sign-math-2026').name, 'Road Sign Math');
  // The strip's sites lead their group in the strip's order (Publishing reads as the strip does), then the rest by
  // name.
  const strip = stripUrls();
  for (const group of model.live) {
    const places = group.things.map((item) => strip.indexOf(new URL(item.thing.url!).href));
    const lead = places.filter((n) => n !== -1);
    assert.deepEqual(
      places.slice(0, lead.length),
      lead.toSorted((a, b) => a - b),
      `${group.name}: strip sites first`
    );
    const rest = group.things.slice(lead.length).map((item) => item.name);
    assert.deepEqual(
      rest,
      rest.toSorted((a, b) => a.localeCompare(b, 'en', { sensitivity: 'base' })),
      group.name
    );
  }
  assert.deepEqual(
    model.live.find((group) => group.name === 'Publishing')!.things.map((item) => item.name),
    [
      'Jamie Thingelstad blog',
      'Weekly Thing',
      'Another Thing',
      'Linking Things',
      'Things I’ve built',
      'Ask Thingy',
      'thingelstad.com MCP'
    ]
  );
  const counted = {
    kind: 'tinylytics' as const,
    url: 'https://notes.yourversionnumber.com',
    observedAt: '2026-10-19T12:00:00Z',
    since: '2025-10-01',
    until: '2026-09-30',
    hits: 1,
    months: [{ month: '2026-09', count: 1 }]
  };
  const built = buildSiteModel(registry, [counted, { ...counted, url: 'https://thingelstad.xyz' }], now).live.flatMap(
    (group) => group.things
  );
  const find = (id: string) => built.find((item) => item.thing.id === id);
  if (find('release-notes'))
    assert.equal(find('release-notes')!.href, 'https://notes.yourversionnumber.com/?ref=xyz-all');
  if (find('things-ive-built'))
    assert.equal(find('things-ive-built')!.href, 'https://thingelstad.xyz/', 'this site never tags itself');
});

test('the feeds are the posts, whole, newest first', () => {
  const feed = jsonFeed(model);
  assert.equal(feed.items.length, registry.posts.length);
  assert.equal(feed.items[0].id, registry.posts[0].id);
  for (let i = 1; i < feed.items.length; i++)
    assert.ok(feed.items[i - 1].date_published >= feed.items[i].date_published);
  const rss = rssFeed(model);
  assert.equal(rss.match(/<item>/g)?.length, Math.min(rssItems, registry.posts.length), 'RSS carries the newest');
  assert.ok(rss.includes(`<guid isPermaLink="false">${registry.posts[0].id}</guid>`), 'newest first');
  assert.ok(rss.includes(`<atom:link href="${siteUrl}/feed.xml"`));
  // A post with a body is in the feed with it, its pictures and its links absolute.
  const full = feed.items.find((item) => item.id === 'kubb-throwing-wood-web-4-0-0')!;
  assert.equal(full.url, `${siteUrl}/posts/kubb-throwing-wood-web-4-0-0/`);
  assert.match(full.content_html, /<h2[^>]*>A hand on the baton<\/h2>/);
  assert.equal(full.content_html.match(/<img src="https:\/\/thingelstad\.xyz\//g)?.length, 5);
  for (const item of feed.items) assert.doesNotMatch(item.content_html, /(?:href|src)="\//, item.id);
  assert.ok(!rss.includes('<description><p>'), 'HTML inside RSS descriptions is escaped');
});

test('the front page’s Artifacts shelf shows the largest sets, each with a picture, and never more than 24', () => {
  const shelf = model.artifactShelf;
  assert.ok(shelf.length > 0 && shelf.length <= 24);
  assert.ok(shelf.every((set) => set.picks.length > 0));
  const pictured = model.artifactSets.filter((set) => set.picks.length);
  assert.deepEqual(
    shelf.map((set) => set.thing.id),
    pictured.slice(0, shelf.length).map((set) => set.thing.id)
  );
});

test('a page that is no thing’s own shares this site’s front page', () => {
  const own = {
    kind: 'screenshot' as const,
    url: `${siteUrl}/`,
    observedAt: '2026-10-20T12:00:00Z',
    image: 'thingelstad-xyz.jpg',
    sha256: 'cd'.repeat(32),
    width: 1280,
    height: 800
  };
  assert.equal(buildSiteModel(registry, [], now).screenshot, null);
  const shot = buildSiteModel(registry, [own], now).screenshot;
  assert.equal(shot?.src, `/assets/screenshots/thingelstad-xyz-${'cd'.repeat(5)}.jpg`);
  assert.equal(shot?.alt, 'The front page of thingelstad.xyz on Oct 20, 2026');
  const face = buildSiteModel(registry, [own], now).face;
  assert.deepEqual(
    { from: face?.from, width: face?.width, height: face?.height, alt: face?.alt },
    { from: 'screenshot', width: 1200, height: 750, alt: shot?.alt }
  );
  assert.match(face?.src ?? '', /^\/assets\/img\/thingelstad-xyz-[0-9a-f]{10}-share\.jpg$/);
});

test('a website thing shows its own front page and page views, and a thing that only links to it does not', () => {
  const site = 'https://rwbookclub.com/';
  const screenshot = {
    kind: 'screenshot' as const,
    url: site,
    observedAt: '2026-10-20T12:00:00Z',
    image: 'rwbookclub-com.jpg',
    sha256: 'ab'.repeat(32),
    width: 1280,
    height: 800
  };
  const views = {
    kind: 'tinylytics' as const,
    url: site,
    observedAt: '2026-10-19T12:00:00Z',
    since: '2025-10-01',
    until: '2026-09-30',
    hits: 30,
    months: [
      { month: '2026-04', count: 10 },
      { month: '2026-09', count: 20 }
    ]
  };
  const club = registry.things.find((t) => t.sources.some((s) => s.kind === 'website' && s.url === site))!;
  const linker = {
    ...registry.things.find((t) => t.id !== club.id)!,
    id: 'linker',
    artifacts: [],
    sources: [{ kind: 'website' as const, url: site, role: 'reference' as const }]
  };
  const built = buildSiteModel({ ...registry, things: [...registry.things, linker] }, [screenshot, views], now);
  const thing = built.things.find((t) => t.id === club.id)!;
  assert.equal(thing.screenshot?.src, `/assets/screenshots/rwbookclub-com-${'ab'.repeat(5)}.jpg`);
  assert.equal(thing.screenshot?.alt, 'The front page of rwbookclub.com on Oct 20, 2026');
  assert.equal(thing.views?.total, 30);
  assert.equal(thing.views?.months.length, 12, 'every month in the window, with zeros where Tinylytics had none');
  assert.deepEqual(thing.views?.months[0], { month: '2025-10', count: 0 });
  assert.deepEqual(thing.views?.months.at(-1), { month: '2026-09', count: 20 });
  const other = built.things.find((t) => t.id === 'linker')!;
  assert.equal(other.screenshot, null);
  assert.equal(other.views, null);
  const markdown = thingMarkdown(thing);
  assert.doesNotMatch(markdown, /sha256|"hits"/, 'the Markdown twin keeps to the record');
  const json = thingsJson(built).things.find((t) => t.id === club.id)!;
  assert.equal(json.screenshot?.url, `${siteUrl}${screenshotAsset(screenshot)}`);
});

test('a thing that lives at a page inside a site shows that page, and its site keeps its own page views', () => {
  const page = 'https://rwbookclub.com/oliver/';
  const at = (url: string, image: string, sha: string) => ({
    kind: 'screenshot' as const,
    url,
    observedAt: '2026-11-10T12:00:00Z',
    image,
    sha256: sha.repeat(32),
    width: 1280,
    height: 800
  });
  const views = {
    kind: 'tinylytics' as const,
    url: 'https://rwbookclub.com/',
    observedAt: '2026-11-10T12:00:00Z',
    since: '2025-10-01',
    until: '2026-10-31',
    hits: 30,
    months: [{ month: '2026-10', count: 30 }]
  };
  const built = buildSiteModel(
    registry,
    [at('https://rwbookclub.com/', 'rwbookclub-com.jpg', 'ab'), at(page, 'rwbookclub-com-oliver.jpg', 'cd'), views],
    now
  );
  const oliver = built.things.find((t) => t.sources.some((s) => s.kind === 'website' && s.url === page))!;
  const club = built.things.find((t) => t.url === 'https://rwbookclub.com/')!;
  assert.equal(oliver.screenshot?.src, `/assets/screenshots/rwbookclub-com-oliver-${'cd'.repeat(5)}.jpg`);
  assert.equal(oliver.screenshot?.alt, 'The page rwbookclub.com/oliver on Nov 10, 2026');
  assert.equal(oliver.screenshot?.page, 'this page');
  assert.equal(oliver.views, null, "a page never takes its whole site's traffic");
  assert.equal(club.screenshot?.src, `/assets/screenshots/rwbookclub-com-${'ab'.repeat(5)}.jpg`);
  assert.equal(club.screenshot?.page, 'the front page');
  assert.equal(club.views?.total, 30);
});

test('a thing whose site is gone shows its pinned Internet Archive capture, and a live screenshot wins', () => {
  const pin = 'https://web.archive.org/web/20110209234653/http://thinglesbot.com/';
  const archived = {
    kind: 'screenshot' as const,
    url: pin,
    observedAt: '2026-11-10T12:00:00Z',
    image: 'web-archive-org-web-20110209234653-http-thinglesbot-com.jpg',
    sha256: 'ef'.repeat(32),
    width: 1280,
    height: 800,
    wayback: { timestamp: '20110209234653', original: 'http://thinglesbot.com/' }
  };
  const bot = registry.things.find((t) => t.sources.some((s) => s.kind === 'website' && s.url === pin))!;
  assert.ok(bot, 'a thing in the registry pins this capture');
  const built = buildSiteModel(registry, [archived], now);
  const shot = built.things.find((t) => t.id === bot.id)!.screenshot!;
  assert.equal(
    shot.src,
    `/assets/screenshots/web-archive-org-web-20110209234653-http-thinglesbot-com-${'ef'.repeat(5)}.jpg`
  );
  assert.equal(shot.place, 'thinglesbot.com');
  assert.equal(shot.date, '2011-02-09', 'the day the Archive captured it, not the day it was photographed');
  assert.equal(shot.alt, 'The front page of thinglesbot.com as the Internet Archive captured it on Feb 9, 2011');
  assert.equal(shot.wayback, 'https://web.archive.org/web/20110209234653/http://thinglesbot.com/');
  assert.equal(shot.href, shot.wayback, 'the picture links to the capture, never to the dead domain');
  assert.equal(shot.site, 'http://thinglesbot.com/');
  const json = thingsJson(built).things.find((t) => t.id === bot.id)!;
  assert.deepEqual(json.screenshot, {
    url: `${siteUrl}${shot.src}`,
    site: 'http://thinglesbot.com/',
    date: '2011-02-09',
    wayback: shot.wayback
  });

  // A thing with both a live screenshot and an archive capture shows the live one.
  const club = registry.things.find((t) => t.url === 'https://rwbookclub.com/')!;
  const clubPin = 'https://web.archive.org/web/20200101000000/https://rwbookclub.com/';
  const both = {
    ...club,
    sources: [
      ...club.sources,
      { kind: 'website' as const, url: clubPin, role: 'archive' as const, photograph: true as const }
    ]
  };
  const live = {
    kind: 'screenshot' as const,
    url: 'https://rwbookclub.com/',
    observedAt: '2026-10-20T12:00:00Z',
    image: 'rwbookclub-com.jpg',
    sha256: 'ab'.repeat(32),
    width: 1280,
    height: 800
  };
  const old = {
    ...archived,
    url: clubPin,
    image: 'web-archive-org-web-20200101000000-https-rwbookclub-com.jpg',
    wayback: { timestamp: '20200101000000', original: 'https://rwbookclub.com/' }
  };
  const mixed = buildSiteModel(
    { ...registry, things: registry.things.map((t) => (t.id === club.id ? both : t)) },
    [old, live],
    now
  );
  const clubShot = mixed.things.find((t) => t.id === club.id)!.screenshot!;
  assert.equal(clubShot.wayback, null);
  assert.equal(clubShot.src, `/assets/screenshots/rwbookclub-com-${'ab'.repeat(5)}.jpg`);
  assert.equal(clubShot.href, 'https://rwbookclub.com/');
});

test('every screenshot the registry asks for has a file of its own', () => {
  const urls = targets(registry).screenshots;
  assert.equal(new Set(urls.map(websiteKey)).size, urls.length);
  for (const url of [
    'https://links.thingelstad.xyz/',
    'https://rwbookclub.com/oliver/',
    'https://elixir.poapkings.com/clan',
    'https://buttondown.com/reading-things',
    'https://rwbookclub.com/'
  ])
    assert.ok(urls.includes(url), url);
});

test('artifacts are published beside their thing, shown by an image where there is one, and carried in the twin', () => {
  const velo = model.things.find((t) => t.id === 'velotweets')!;
  const byFile = new Map(velo.artifacts.map((artifact) => [artifact.file, artifact]));
  const logo = byFile.get('masthead-logo.png')!;
  assert.equal(logo.src, '/things/velotweets/artifacts/masthead-logo.png');
  assert.deepEqual(
    { src: logo.image?.src, width: logo.image?.width, height: logo.image?.height },
    { src: logo.src, width: 200, height: 100 },
    'an image is shown as itself and links to itself'
  );
  assert.match(logo.image?.picture?.src ?? '', /^\/assets\/img\/masthead-logo-[0-9a-f]{10}-200\.webp$/);
  assert.equal(logo.kind, 'PNG image');
  const icons = byFile.get('jerseys.zip')!;
  assert.equal(icons.src, '/things/velotweets/artifacts/jerseys.zip');
  assert.equal(
    icons.image?.src,
    '/things/velotweets/artifacts/jerseys.png',
    'a file a browser cannot show uses its preview'
  );
  assert.equal(icons.kind, 'ZIP archive');
  assert.equal(byFile.get('color-palette.ase')!.image, null, 'a file with no preview is a download only');
  for (const artifact of velo.artifacts)
    assert.equal(artifact.bytes, readFileSync(`content/artifacts/velotweets/${artifact.file}`).length);
  // A thing with none, made from a copy of the record, so that no real thing has to stay without any.
  const bareRecord = {
    ...registry.things.find((t) => t.id === 'velotweets')!,
    artifacts: undefined,
    bundles: undefined
  };
  const bare = buildSiteModel(
    { ...registry, things: registry.things.map((t) => (t.id === 'velotweets' ? bareRecord : t)) },
    observations,
    now
  ).things.find((t) => t.id === 'velotweets')!;
  assert.deepEqual(bare.artifacts, []);

  const { frontmatter } = splitFrontmatter(thingMarkdown(velo), 'twin') as { frontmatter: Record<string, unknown> };
  const twinArtifacts = frontmatter.artifacts as Record<string, unknown>[];
  assert.equal(twinArtifacts.length, velo.artifacts.length);
  assert.deepEqual(twinArtifacts.at(-1), {
    file: 'jerseys.zip',
    title: icons.title,
    caption: icons.caption,
    preview: 'jerseys.png',
    url: `${siteUrl}/things/velotweets/artifacts/jerseys.zip`,
    page: `${siteUrl}/artifacts/velotweets/jerseys.zip/`
  });
  assert.ok(!thingMarkdown(bare).includes('artifacts:'));
  const json = thingsJson(model).things.find((t) => t.id === 'velotweets')!;
  assert.equal(json.artifacts?.[0].url, `${siteUrl}/things/velotweets/artifacts/masthead-logo.png`);
  assert.equal(json.artifacts?.[0].kind, 'PNG image');
  assert.equal(json.artifacts?.[0].bytes, logo.bytes);
  assert.throws(
    () => buildSiteModel({ ...registry, artifactFiles: undefined }, observations, now),
    /\/[a-z0-9.-]+ was not measured; load the registry with loadRegistry/
  );
});

test('bundles group a thing’s artifacts in their order, and the twin and things.json carry them', () => {
  const changelog = model.things.find((t) => t.id === 'changelog')!;
  const record = registry.things.find((t) => t.id === 'changelog')!;
  assert.deepEqual(
    changelog.bundles.map((b) => b.id),
    record.bundles!.map((b) => b.id)
  );
  // Each bundle holds its own artifacts in their listed order, and together they hold every one the record lists
  // once. The artifacts its posts hold are the thing's too, and belong to no bundle.
  for (const bundle of changelog.bundles)
    assert.deepEqual(
      bundle.artifacts.map((a) => a.file),
      record.artifacts!.filter((a) => a.bundle === bundle.id).map((a) => a.file)
    );
  assert.equal(
    changelog.bundles.reduce((n, b) => n + b.artifacts.length, 0),
    changelog.artifacts.filter((a) => !a.post).length
  );
  assert.equal(changelog.bundles[0].artifacts[0].src, '/things/changelog/artifacts/api-plan-2026-10-29.md');
  assert.deepEqual(model.things.find((t) => t.id === 'velotweets')!.bundles, [], 'artifacts without bundles');

  const { frontmatter } = splitFrontmatter(thingMarkdown(changelog), 'twin') as {
    frontmatter: Record<string, unknown>;
  };
  assert.deepEqual(frontmatter.bundles, record.bundles, 'the twin carries the bundles as written');
  const inTwin = (frontmatter.artifacts as Record<string, unknown>[]).find((a) =>
    String(a.file).endsWith('api-plan-2026-10-29.md')
  );
  assert.equal(inTwin?.bundle, 'the-plan');
  assert.ok(!thingMarkdown(model.things.find((t) => t.id === 'velotweets')!).includes('bundles:'));
  const json = thingsJson(model).things.find((t) => t.id === 'changelog')!;
  assert.deepEqual(json.bundles, record.bundles);
  assert.equal(json.artifacts?.find((a) => a.file.endsWith('api-plan-2026-10-29.md'))?.bundle, 'the-plan');
});

test('a post holds its artifacts, the thing lists them, and the twin carries both', () => {
  const post = model.posts.find((p) => p.id === 'kubb-throwing-wood-web-4-0-0')!;
  const web = model.things.find((t) => t.id === 'kubb-throwing-wood-web')!;
  assert.equal(post.page, '/posts/kubb-throwing-wood-web-4-0-0/');
  assert.deepEqual(
    post.blocks.flatMap((b) => (b.kind === 'artifacts' ? [b.artifacts.length] : [])),
    [1, 2, 1, 1],
    'pictures on neighbouring lines stand side by side'
  );
  for (const artifact of post.artifacts) {
    assert.equal(artifact.src, `/things/kubb-throwing-wood-web/artifacts/${artifact.file}`, 'its address is unchanged');
    assert.equal(artifact.post?.id, post.id);
    assert.ok(web.artifacts.some((a) => a.file === artifact.file));
  }
  assert.equal(web.latestPosts.length, 5);
  assert.equal(web.latestPosts.length + web.earlierPosts.reduce((n, g) => n + g.posts.length, 0), web.posts.length);
  assert.ok(post.neighbors.before!.date <= post.date && post.neighbors.after!.date >= post.date);
  const twin = splitFrontmatter(postMarkdown(post), 'twin') as { frontmatter: Record<string, unknown>; body: string };
  assert.equal(twin.frontmatter.page, `${siteUrl}${post.page}`);
  assert.equal((twin.frontmatter.artifacts as unknown[]).length, 5);
  assert.ok(
    twin.body.includes(`![The hand, in the lesson](${siteUrl}/things/kubb-throwing-wood-web/artifacts/the-hand.png)`)
  );
  // Every artifact has one page, and each belongs to one thing or one post.
  const pages = model.artifacts.map((kept) => kept.artifact.page);
  assert.equal(new Set(pages).size, pages.length);
  assert.equal(
    pages.length,
    model.things.reduce((n, t) => n + t.artifacts.length, 0)
  );
});

test('the years and sparklines render without gaps in the data', () => {
  const { timeline, years } = model;
  assert.equal(years.length, timeline.lastYear - timeline.firstYear + 1);
  assert.equal(years[0].year, timeline.lastYear, 'newest year first');
  assert.equal(years.flatMap((y) => y.started).length, timeline.rows.length, 'each thing starts once');
  assert.equal(years.flatMap((y) => y.posts).length, registry.posts.length, 'each post is in one year');
  for (const y of years) {
    assert.equal(y.total, y.started.length + y.already.length, `${y.year}: alive is new plus already alive`);
    assert.ok(y.share > 0 && y.share <= 100, `${y.year}: its bar fits`);
    assert.match(y.row, new RegExp(`^${y.total} alive`));
    assert.equal(y.older, y.year > timeline.firstYear ? y.year - 1 : null);
    assert.equal(y.newer, y.year < timeline.lastYear ? y.year + 1 : null);
    for (const week of y.weeks) assert.ok(week.start.startsWith(String(y.year)), week.id);
    for (const post of y.posts) assert.ok(post.date.startsWith(String(y.year)), post.id);
    assert.deepEqual(
      y.months.flatMap((m) => m.posts.map((p) => p.id)),
      y.posts.map((p) => p.id)
    );
  }
  assert.ok(
    years.some((y) => y.tiles.length),
    'the logs give some year its work'
  );
  assert.ok(model.timeline.rows.length + model.timeline.undated.length === model.things.length);
  for (const row of model.timeline.rows) assert.ok(row.start <= row.end, row.thing.id);
  const line = sparkline(model.things[0].months, 'test');
  assert.equal(line.match(/<rect/g)?.length, 12);
});

test('stars and forks show only at the reach threshold', () => {
  assert.equal(reach({ stars: reachThreshold - 1, forks: 40 }), null);
  assert.equal(reach({}), null, 'observations from before the counts existed show nothing');
  assert.equal(reach({ stars: 1370, forks: 1 }), '1,370 stars and 1 fork on GitHub');
});

test('stickers are initials on a tile whose hue and tilt follow from the id', () => {
  assert.deepEqual(sticker('weekly-thing', 'Weekly Thing'), sticker('weekly-thing', 'Weekly Thing'));
  assert.equal(sticker('weekly-thing', 'Weekly Thing').letters, 'WT');
  assert.equal(sticker('elixir', 'Elixir').letters, 'EL');
  assert.equal(sticker('612-poap-challenge', '612 POAP Challenge').letters, '6P');
  assert.notEqual(sticker('elixir', 'Elixir').hue, sticker('elixir-bot', 'Elixir Bot').hue);
  const { hue, tilt } = sticker('mb', 'mb');
  assert.ok(hue >= 0 && hue < 360 && tilt >= -3 && tilt <= 3);
});

test('connection diagrams draw the same edges as the list, escaped and linked', () => {
  const lonely = model.things.find((t) => !t.connections.length && !t.inbound.length)!;
  assert.equal(connectionSource(lonely, model), null);
  assert.equal(connectionDiagram(lonely, model), null);
  const bot = model.things.find((t) => t.id === 'elixir-bot')!;
  const source = connectionSource(bot, model)!;
  assert.match(source, /^ {2}t0\["Elixir Bot"\]:::self$/m);
  assert.equal(source.match(/ -->\|| -\.->\|/g)?.length, bot.connections.length + bot.inbound.length);
  assert.equal(
    source.match(/ -\.->\|/g)?.length ?? 0,
    [...bot.connections, ...bot.inbound].filter((e) => e.kind === 'lineage').length
  );
  assert.match(source, /click t\d+ href "\/things\/elixir\/"/);
  const odd = { ...bot, title: 'Say "#1"', connections: [], inbound: bot.inbound.slice(0, 1) };
  assert.match(connectionSource(odd, model)!, /t0\["Say #quot;#35;1#quot;"\]:::self/);
  const diagram = connectionDiagram(bot, model)!;
  assert.match(diagram.wide, /^<svg[^>]*role="graphics-document document"/);
  assert.ok(diagram.wide.includes('href="/things/elixir/"'));
  assert.ok(diagram.wide.includes('class="pele-node pele-shape-rect self"'));
  assert.doesNotMatch(diagram.wide, /<script/);
  assert.equal(diagram.narrow, null, `a hub wider than ${phoneWidth}px is left to the list on phones`);
  assert.ok(
    connectionDiagram(
      model.things.find((t) => t.id === 'mb')!,
      model
    )!.narrow
  );
});

const shared = readFileSync(sitesPath, 'utf8');

test('the sites strip lists the shared sites in file order, with this site current', () => {
  const { sites } = parseSites(shared);
  const strip = sitesStrip(sites);
  assert.deepEqual(
    strip.map((item) => item.id),
    sites.filter((site) => site.in_sites_strip).map((site) => site.id)
  );
  assert.ok(!strip.some((item) => item.id === 'escape'), 'Escaping Things stays out');
  assert.deepEqual(
    strip.filter((item) => item.current),
    [
      {
        id: 'xyz',
        href: 'https://thingelstad.xyz/?ref=sites-strip-xyz',
        description: sites.find((site) => site.id === 'xyz')!.description,
        label: 'Projects',
        current: true
      }
    ]
  );
  for (const item of strip) {
    const site = sites.find((s) => s.id === item.id)!;
    assert.equal(item.label, site.strip_label, `${item.id} reads the same as on every other site`);
    assert.equal(item.href, `${site.url}?ref=sites-strip-xyz`);
  }
  const all = sitesStripAll(parseSites(shared).strip_all);
  assert.deepEqual(all, {
    href: 'https://thingelstad.xyz/all/?ref=sites-strip-xyz',
    label: 'All Things',
    description: (JSON.parse(shared) as { strip_all: { description: string } }).strip_all.description,
    page: '/all/'
  });
  const data = JSON.parse(shared) as Record<string, unknown>;
  assert.throws(() => parseSites(JSON.stringify({ ...data, strip_all: undefined })), /has no strip_all/);
  assert.throws(
    () => parseSites(JSON.stringify({ ...data, strip_all: { ...(data.strip_all as object), url: 'http://x/' } })),
    /must be HTTPS/
  );
  const without = sites.map((site) => (site.id === 'xyz' ? { ...site, in_sites_strip: false } : site));
  assert.throws(() => sitesStrip(without), /does not put xyz in the strip/);
  assert.throws(() => parseSites('{"sites": []}'), /has no sites list/);
  assert.throws(
    () => parseSites(JSON.stringify({ ...JSON.parse(shared), sites: [{ ...sites[0], url: 'http://example.com/' }] })),
    /not an HTTPS URL/
  );
});

test('the shared list names Jamie the same way on every site', () => {
  const { owner } = parseSites(shared);
  const data = JSON.parse(shared) as { owner: Record<string, unknown> };
  assert.deepEqual(owner, data.owner);
  assert.equal(owner.name, 'Jamie Thingelstad');
  assert.equal(owner.url, 'https://www.thingelstad.com/', 'the identity link is the clean URL');
  assert.match(owner.avatar, /^https:\/\/avatars\.micro\.blog\//);
  assert.ok(owner.note.length > 0);
  assert.ok(owner.rel_me.length > 0 && owner.rel_me.every((url) => url.startsWith('https://')));
  const without = (change: Record<string, unknown>) =>
    JSON.stringify({ ...JSON.parse(shared), owner: { ...data.owner, ...change } });
  assert.throws(() => parseSites(JSON.stringify({ sites: JSON.parse(shared).sites })), /has no owner/);
  assert.throws(() => parseSites(without({ note: '' })), /the owner has no note/);
  assert.throws(() => parseSites(without({ avatar: 'http://example.com/me.jpg' })), /must be HTTPS/);
  assert.throws(() => parseSites(without({ rel_me: ['http://example.com/'] })), /rel_me/);
  assert.throws(() => parseSites(without({ rel_me: [] })), /rel_me/);
});

test('the search facets count every thing, and each row carries the values it is counted under', () => {
  const facet = (name: string) => model.facets.find((f) => f.name === name)!;
  assert.deepEqual(
    model.facets.map((f) => f.name),
    ['status', 'year', 'topic', 'collection', 'language', 'has']
  );
  // Status in the legend's order, with the legend's counts; every thing has one status and one collection.
  assert.deepEqual(
    facet('status').values.map((v) => [v.value, v.count]),
    model.statuses.map((s) => [s.status, s.count])
  );
  for (const name of ['status', 'collection'])
    assert.equal(
      facet(name).values.reduce((sum, v) => sum + v.count, 0),
      model.things.length
    );
  assert.deepEqual(
    facet('collection').values.map((v) => v.label),
    model.collections.map((c) => c.name)
  );
  assert.ok(
    facet('collection').values.some((v) => v.value === 'art-and-archives'),
    'a slug spells out &'
  );
  // Every year from the first start to this one, empty years included, so the histogram has no gaps.
  const years = facet('year').values.map((v) => Number(v.value));
  assert.equal(years.at(-1), now.getUTCFullYear());
  assert.ok(years.every((year, i) => !i || year === years[i - 1] + 1));
  assert.ok(facet('year').values.some((v) => !v.count));
  assert.equal(
    facet('year').values.reduce((sum, v) => sum + v.count, 0),
    model.things.filter((t) => t.started).length
  );
  for (const f of model.facets) assert.equal(f.most, Math.max(...f.values.map((v) => v.count)));
  // Topics and languages most first.
  for (const name of ['topic', 'language']) {
    const counts = facet(name).values.map((v) => v.count);
    assert.deepEqual(
      counts,
      counts.toSorted((a, b) => b - a)
    );
  }
  for (const thing of model.things) {
    const values = (name: string) => thing.filters.filter((f) => f.name === name).map((f) => f.value);
    assert.deepEqual(values('status'), [thing.status]);
    assert.deepEqual(
      values('topic'),
      thing.topicList.map((t) => t.id)
    );
    assert.deepEqual(values('year'), thing.started ? [thing.started.slice(0, 4)] : []);
    // The language is the top one GitHub reports for each repository, never a claim of the registry's.
    const top = new Set(
      thing.sources.flatMap((source) =>
        source.observation?.kind === 'github' ? source.observation.languages.slice(0, 1).map((l) => l.name) : []
      )
    );
    assert.deepEqual(
      thing.filters.filter((f) => f.name === 'language').map((f) => f.label),
      [...top]
    );
    for (const f of thing.filters) {
      assert.match(f.value, /^[a-z0-9-]+$/, 'a value is a slug that fits the address and data-filters');
      assert.ok(facet(f.name).values.some((v) => v.value === f.value && v.label === f.label));
    }
  }
});

test('a ref joins any query and goes before any fragment', () => {
  assert.equal(
    withRef('https://weekly.thingelstad.com/', 'xyz-thing'),
    'https://weekly.thingelstad.com/?ref=xyz-thing'
  );
  assert.equal(
    withRef('https://thingy.thingelstad.com/?prompt=a%20b', 'xyz-thing'),
    'https://thingy.thingelstad.com/?prompt=a%20b&ref=xyz-thing'
  );
  assert.equal(
    withRef('https://weekly.thingelstad.com/archive/306/#journal', 'xyz-source'),
    'https://weekly.thingelstad.com/archive/306/?ref=xyz-source#journal'
  );
  assert.equal(
    withRef('https://thingy.thingelstad.com/?from=a#top', 'xyz-thing'),
    'https://thingy.thingelstad.com/?from=a&ref=xyz-thing#top'
  );
  assert.equal(withRef('https://www.thingelstad.com/?', 'xyz-thing'), 'https://www.thingelstad.com/?ref=xyz-thing');
});

test('only links to another strip site carry a ref', () => {
  const { sites } = parseSites(shared);
  const ref = siteRef(sites);
  for (const site of sites.filter((s) => s.in_sites_strip && s.id !== 'xyz'))
    assert.equal(ref(site.url, 'thing'), `${site.url}?ref=xyz-thing`, site.id);
  assert.equal(
    ref('https://www.thingelstad.com/2021/04/28/four-great-years.html', 'source'),
    'https://www.thingelstad.com/2021/04/28/four-great-years.html?ref=xyz-source'
  );
  for (const url of [
    'https://thingelstad.xyz/', // this site
    'https://escape.thingelstad.com/', // not in the strip
    'https://ottoai.thingelstad.com/',
    'https://github.com/jthingelstad/thingelstad.xyz',
    'not a url'
  ])
    assert.equal(ref(url, 'thing'), url);
});

const commitAt = (n: number, date: string, by: CommitEntry['by'], extra: Partial<CommitEntry> = {}): CommitEntry => ({
  sha: String(n).padStart(12, '0'),
  date,
  subject: `Change ${n}`,
  by,
  ...extra
});
const sharedLog: CommitLogObservation = {
  kind: 'commits',
  repository: 'owner/sharedLog',
  url: 'https://github.com/owner/sharedLog',
  observedAt: '2026-10-22T15:00:00.000Z', // Thursday Oct 22, Central
  branch: 'main',
  commits: [
    commitAt(9, '2026-10-23T01:00:00.000Z', 'me'), // after the collection: waits for the next one
    commitAt(1, '2026-10-22T04:30:00.000Z', 'agent', { agents: ['claude'], paths: ['a', 'b'] }), // Oct 21 Central
    commitAt(2, '2026-10-21T15:00:00.000Z', 'agent', { paths: ['a'], pr: 7, subject: 'Add a page (#7)' }),
    commitAt(3, '2026-10-19T15:00:00.000Z', 'others', { paths: ['b'] }),
    commitAt(4, '2026-10-12T15:00:00.000Z', 'me', { paths: ['a'] }),
    commitAt(5, '2024-03-01T15:00:00.000Z', 'me', { paths: ['a'] })
  ],
  tags: [{ name: 'v1', date: '2026-10-21T16:00:00.000Z' }]
};
const successor: CommitLogObservation = {
  ...sharedLog,
  repository: 'someone/fork',
  url: 'https://github.com/someone/fork',
  commits: [commitAt(8, '2026-10-21T15:00:00.000Z', 'others')],
  tags: []
};
const posts: PublicationsObservation = {
  kind: 'publications',
  url: 'https://a.example.com/',
  feed: 'https://a.example.com/feed.xml',
  observedAt: '2026-10-22T14:00:00.000Z',
  items: [
    { url: 'https://a.example.com/post', title: 'A post', date: '2026-10-21T17:00:00.000Z' },
    { url: null, title: null, excerpt: 'Opening words', date: '2026-10-20T17:00:00.000Z' }
  ]
};
const activityThings: ActivityThing[] = [
  {
    id: 'a',
    title: 'Thing A',
    page: '/things/a/',
    status: 'active',
    sources: [
      { kind: 'github', repository: 'owner/sharedLog', role: 'implementation', path: 'a' },
      { kind: 'github', repository: 'someone/fork', role: 'successor' },
      { kind: 'website', url: 'https://a.example.com/', role: 'website', feed: 'https://a.example.com/feed.xml' },
      { kind: 'website', url: 'https://a.example.com/', role: 'podcast', feed: 'https://a.example.com/feed.xml' }
    ]
  },
  {
    id: 'b',
    title: 'Thing B',
    page: '/things/b/',
    status: 'retired',
    sources: [
      { kind: 'github', repository: 'owner/sharedLog', role: 'implementation', path: 'b' },
      { kind: 'website', url: 'https://a.example.com/', role: 'reference', feed: 'https://a.example.com/feed.xml' }
    ]
  },
  {
    id: 'c',
    title: 'Thing C',
    page: '/things/c/',
    status: 'active',
    sources: [{ kind: 'github', repository: 'owner/sharedLog', role: 'implementation' }]
  }
];

test('activity groups commits and posts by Central day and Monday week, counting each commit once', () => {
  assert.equal(localDay('2026-10-22T04:30:00.000Z'), '2026-10-21');
  assert.equal(weekOf('2026-10-25'), '2026-10-19');
  assert.equal(weekOf('2026-10-19'), '2026-10-19');
  const { activity, things } = buildActivity(activityThings, [sharedLog, successor], [posts]);
  assert.equal(activity.collected, '2026-10-22T15:00:00.000Z');
  assert.equal(
    activity.total,
    5,
    'the sharedLog commit is counted once, the successor and the future commit not at all'
  );
  assert.equal(activity.publications, 2, 'a newsletter and its podcast feed count once; a reference feed not at all');
  assert.deepEqual(
    activity.years.map((y) => [y.year, y.total]),
    [
      [2026, 4],
      [2025, 0],
      [2024, 1]
    ]
  );
  const [week, last] = activity.weeks;
  assert.equal(week.id, 'w-2026-10-19');
  assert.equal(week.current, true);
  assert.equal(last.id, 'w-2026-10-12');
  assert.equal(activity.weeks.length, 12);
  assert.equal(week.commits, 3);
  assert.deepEqual(week.who, { me: 0, agent: 2, others: 1, claude: 1, codex: 0 });
  const a = week.things.find((t) => t.id === 'a')!;
  assert.equal(a.commits, 2);
  assert.equal(a.publicationCount, 2);
  assert.deepEqual(
    a.headlines.map((h) => h.text),
    ['Change 1', 'Add a page (#7)'],
    'a directory scope has no tags'
  );
  assert.equal(a.more, 0);
  assert.equal(a.moreUrl, null, 'every commit is a headline, so no link to the rest');
  const c = week.things.find((t) => t.id === 'c')!;
  assert.deepEqual(
    c.headlines.map((h) => h.text),
    ['Change 1', 'Tagged v1', 'Add a page (#7)'],
    'tags, then pull requests, then the rest, shown newest first'
  );
  assert.equal(c.more, 1);
  assert.equal(c.moreUrl, 'https://github.com/owner/sharedLog/commits/main?since=2026-10-19&until=2026-10-25');
  assert.deepEqual(
    a.published.map((p) => [p.text, p.url]),
    [
      ['A post', 'https://a.example.com/post'],
      ['Opening words', '/things/a/']
    ]
  );
  assert.deepEqual(
    activity.days.map((d) => d.day),
    ['2026-10-21', '2026-10-20', '2026-10-19', '2026-10-12', '2024-03-01'],
    'complete days only: the collection ran on Oct 22'
  );
  assert.equal(activity.days[0].week, 'w-2026-10-19');
  const recordA = things.get('a')!;
  assert.equal(recordA.total, 4);
  assert.equal(recordA.firstCommit, '2024-03-01');
  assert.deepEqual(
    recordA.years.map((y) => y.total),
    [1, 0, 1 + 2],
    'every year from the first commit to now, for an active thing'
  );
  assert.deepEqual(recordA.peak, { year: 2026, total: 3 });
  assert.equal(recordA.recent[0].week, 'w-2026-10-19');
  assert.equal(recordA.recent.at(-1)!.week, null, 'a week no longer shown has no anchor');
  const recordB = things.get('b')!;
  assert.deepEqual(
    recordB.years.map((y) => y.year),
    [2026],
    'a retired thing stops at its last commit'
  );
  assert.equal(recordB.publications, 0);
});

test('activity reads as sentences, charts, and a feed of complete days', () => {
  const who = { me: 2, agent: 46, others: 0, claude: 40, codex: 1 };
  assert.equal(
    activitySummary({ commits: 48, who, publications: 2 }),
    '48 commits (40 with Claude, 1 with Codex, 5 with another agent, 2 by Jamie) and 2 publications'
  );
  const claude = { me: 0, agent: 9, others: 0, claude: 9, codex: 0 };
  assert.equal(
    activitySummary({ total: 9, who: claude, publications: 1 }),
    '9 commits, all with Claude, and 1 publication'
  );
  assert.equal(activitySummary({ commits: 1, who: { ...claude, agent: 0, claude: 0, me: 1 } }), '1 commit by Jamie');
  assert.equal(
    activitySummary({ commits: 0, who: { ...claude, agent: 0, claude: 0 }, publicationCount: 3 }),
    '3 publications'
  );
  const bar = whoBar(who, 96, '2026: <48> commits');
  assert.match(bar, /aria-label="2026: &lt;48&gt; commits"/);
  assert.equal(bar.match(/class="who-(me|agent|others)"/g)?.length, 2, 'one mark for each author with commits');
  assert.match(bar, /<title>46 with an agent<\/title>/);
  const { things } = buildActivity(activityThings, [sharedLog], [posts]);
  const columns = yearColumns(things.get('a')!, 'Thing A');
  assert.equal(columns.match(/class="who-none"/g)?.length, 1, 'an empty year is a hairline');
  assert.match(columns, /aria-label="Thing A: commits per year from 2024 to 2026, 4 commits in all"/);
  assert.equal(yearColumns(things.get('b')!, 'Thing B'), '', 'one year is a number, not a chart');

  const rss = activityRss(model);
  assert.equal(rss.match(/<item>/g)?.length, model.activity.days.length);
  assert.ok(model.activity.days.length <= 30);
  assert.ok(rss.includes(`<atom:link href="${siteUrl}/activity.xml"`));
  assert.ok(!rss.includes('<description><p>'), 'HTML inside RSS descriptions is escaped');
  for (const day of model.activity.days) {
    assert.ok(rss.includes(`<guid isPermaLink="false">activity-${day.day}</guid>`));
    assert.ok(day.day < localDay(model.activity.collected!), 'a day is in the feed once it is over');
  }
});

test('an interview session is a source: its questions are addressed, point at their things, and the things point back', () => {
  assert.ok(model.interviews.length >= 6, 'the registry has its sessions');
  assert.deepEqual(
    model.interviews.map((item) => item.session),
    model.interviews.map((_, index) => model.interviews.length - index),
    'newest session first, with no gaps'
  );
  const item = model.interviews.find((session) => session.questions.some((q) => q.things.length))!;
  assert.equal(item.page, `/interviews/${item.id}/`);
  assert.equal(item.markdown, `/interviews/${item.id}.md`);
  assert.equal(item.name, `Session ${item.session}: ${item.title}`);
  assert.deepEqual(
    item.cast.map((thing) => thing.id),
    [...new Set(item.questions.flatMap((q) => q.things.map((thing) => thing.id)))],
    'the cast is the things in the order they first come up'
  );
  // Every question has a title, the question as asked, and at least one answer from Jamie. A question skipped in the
  // sitting keeps its number, so the ones after it never move, and has a line of Thingy's saying so in place of an answer.
  const skipped = new Set([78]);
  for (const session of model.interviews)
    for (const question of session.questions) {
      assert.ok(question.title && question.question, `question ${question.n} has its title and text`);
      assert.ok(
        question.turns.some((turn) => turn.who === (skipped.has(question.n) ? 'thingy' : 'jamie')),
        `question ${question.n} has an answer`
      );
    }
  // Each thing the session is about lists it and the numbers of its questions.
  for (const question of item.questions)
    for (const thing of question.things) {
      const link = thing.interviews.find((i) => i.id === item.id)!;
      assert.ok(link, `${thing.id} points at the session`);
      assert.ok(link.questions.includes(question.n), `${thing.id} points at question ${question.n}`);
    }
  // Computed: the things no question has reached yet.
  assert.ok(model.stillToAsk.length > 0, 'some things are still to ask');
  for (const thing of model.stillToAsk)
    assert.ok(!thing.interviews.length, `${thing.id} is still to ask and has no question`);
  assert.ok(
    model.things.filter((thing) => !thing.interviews.length).length === model.stillToAsk.length,
    'still to ask is exactly the things with no question'
  );
  // The correction under question 40 is Thingy's, and it sits under Jamie's answer.
  const correction = model.interviews
    .flatMap((session) => session.questions)
    .find((q) => q.n === 40)!
    .turns.at(-1)!;
  assert.equal(correction.who, 'correction');
  assert.match(correction.text, /Twitter4R/);
  // llms.txt and things.json carry it; the things.json record keeps the transcript and the question addresses.
  assert.ok(
    llmsText(model).includes(
      `## Interviews\n\n- [${model.interviews[0].name}](${siteUrl}${model.interviews[0].page}): ${model.interviews[0].point}`
    )
  );
  assert.deepEqual(llmsShapeProblems(llmsText(model)), []);
  const json = thingsJson(model) as unknown as {
    interviews: {
      id: string;
      session: number;
      point: string;
      page: string;
      body: string;
      questions: { n: number; title: string; url: string; things: string[] }[];
    }[];
  };
  const record = json.interviews.find((i) => i.id === item.id)!;
  assert.equal(record.page, `${siteUrl}${item.page}`);
  assert.equal(record.session, item.session);
  assert.equal(record.point, item.point);
  assert.equal(record.body, item.body.trim());
  const first = item.questions[0];
  assert.deepEqual(
    {
      n: record.questions[0].n,
      title: record.questions[0].title,
      url: record.questions[0].url,
      things: record.questions[0].things
    },
    {
      n: first.n,
      title: first.title,
      url: `${siteUrl}${item.page}#q${first.n}`,
      things: first.things.map((thing) => thing.id)
    }
  );
  assert.ok(!('cast' in record) && !('previous' in record));
  // Each thing's record names the sessions it is in and the question numbers; a thing in none has no key.
  const records = (json as unknown as { things: { id: string; interviews?: { id: string; questions: number[] }[] }[] })
    .things;
  const tagged = item.questions.find((q) => q.things.length)!;
  const about = records.find((thing) => thing.id === tagged.things[0].id)!;
  assert.ok(about.interviews!.some((i) => i.id === item.id && i.questions.includes(tagged.n)));
  assert.ok(records.some((thing) => !('interviews' in thing)));
});

test('a session reads into turns: speakers, follow-ups, a paragraph that continues, and a correction', () => {
  const [one, two] = parseTranscript(
    '### 1. Why?\n\n**Jamie:** Because.\n\nAnd also.\n\n#### Follow-up: Where?\n\n**Jamie:** Here.\n\n**Thingy:** Got it.\n\n### 2. How?\n\n**Jamie:** So.\n\n**Thingy’s correction:** Not so.\n'
  );
  assert.deepEqual(one, {
    n: 1,
    question: 'Why?',
    turns: [
      { who: 'jamie', text: 'Because.\n\nAnd also.' },
      { who: 'thingy', followUp: true, text: 'Where?' },
      { who: 'jamie', text: 'Here.' },
      { who: 'thingy', text: 'Got it.' }
    ]
  });
  assert.deepEqual(two.turns.at(-1), { who: 'correction', text: 'Not so.' });
  assert.throws(() => parseTranscript('### 1. Why?\n\nNo speaker.\n'), /no speaker/);
});

test('every sitemap page carries the date its content last changed, never the build', () => {
  const dates: Record<string, string> = {
    'content/things/weekly-thing.md': '2026-10-01T09:00:00-05:00',
    'content/topics.yaml': '2026-09-01T00:00:00Z',
    'content/featured.yaml': '2026-10-24T00:00:00Z',
    'content/posts/2026/weekly-thing-357.md': '2026-10-02T00:00:00Z',
    'content/stories/weekly-thing-tools.md': '2099-01-01T00:00:00Z',
    'content/interviews/session-1.md': '2026-11-05T00:00:00Z',
    'content/interviews/session-2.md': '2026-11-05T00:00:00Z',
    'content/interviews/session-3.md': '2026-11-05T00:00:00Z',
    'content/interviews/session-4.md': '2026-11-05T00:00:00Z',
    'content/interviews/session-5.md': '2026-11-05T00:00:00Z',
    'content/interviews/session-6.md': '2026-11-05T00:00:00Z',
    'content/interviews/session-7.md': '2026-11-05T00:00:00Z',
    'content/interviews/session-8.md': '2026-11-05T00:00:00Z',
    'content/interviews/session-9.md': '2026-11-05T00:00:00Z',
    'content/interviews/session-10.md': '2026-11-05T00:00:00Z'
  };
  const fileDate = (path: string) =>
    dates[path] ??
    (path.startsWith('content/artifacts/') && path.includes('.') ? '2026-09-01T00:00:00Z' : undefined) ??
    Object.entries(dates)
      .filter(([file]) => file.startsWith(`${path}/`))
      .map(([, date]) => date)
      .sort()
      .at(-1) ??
    (path.startsWith('content/things/') ? '2026-01-02T03:04:05Z' : null);
  const entries = sitemapEntries(model, fileDate);
  const xml = sitemapXml(entries);
  const urls = [...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)].map((match) => match[1]);
  assert.equal(
    urls.length,
    7 +
      model.years.length +
      model.things.length +
      model.artifactPages.length +
      model.posts.length +
      model.artifacts.length +
      (model.stories.length ? 1 + model.stories.length : 0) +
      (model.interviews.length ? 1 + model.interviews.length : 0)
  );
  for (const url of urls)
    assert.match(
      url,
      /^<loc>https:\/\/thingelstad\.xyz\/[^<]*<\/loc><lastmod>\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z<\/lastmod>$/
    );
  assert.doesNotMatch(xml, /<priority>|<changefreq>/);
  const lastmod = (page: string) => entries.find((entry) => entry.loc === `${siteUrl}${page}`)?.lastmod;
  // A thing: its record's commit, its events and its newest evidence, whichever is newest. Never the build.
  const weekly = model.things.find((thing) => thing.id === 'weekly-thing')!;
  const expected = [
    Date.parse('2026-10-01T14:00:00Z'),
    Date.parse(weekly.latest?.date ?? '1970'),
    ...weekly.posts.map((e) => Date.parse(toInstant(e.date)))
  ];
  assert.ok(
    weekly.stories.some((story) => story.id === 'weekly-thing-tools'),
    'the fixture names a story it is in'
  );
  // A story it is in dates its page too, as the page shows the story's title; here the story file is the newest.
  assert.equal(lastmod('/things/weekly-thing/'), '2099-01-01T00:00:00Z');
  assert.ok(Math.max(...expected) < Date.parse('2099-01-01T00:00:00Z'));
  assert.equal(lastmod('/stories/weekly-thing-tools/'), '2099-01-01T00:00:00Z');
  assert.equal(lastmod('/stories/'), '2099-01-01T00:00:00Z');
  assert.equal(lastmod('/'), '2099-01-01T00:00:00Z', 'the front page shows the story cards');
  // A post's file holds its artifacts' titles and captions, so an edit to it dates every page that shows them.
  const post = model.posts.find((item) => item.id === 'kubb-throwing-wood-web-4-0-0')!;
  const edited = `content/posts/2026/${post.id}.md`;
  const after = sitemapEntries(model, (path) => (edited.startsWith(path) ? '2098-01-01T00:00:00Z' : fileDate(path)));
  for (const page of [
    post.page,
    '/artifacts/kubb-throwing-wood-web/the-hand.png/',
    '/things/kubb-throwing-wood-web/',
    '/things/kubb-throwing-wood-web/all-artifacts/',
    '/things/kubb-engine/',
    '/artifacts/'
  ])
    assert.equal(after.find((entry) => entry.loc === `${siteUrl}${page}`)?.lastmod, '2098-01-01T00:00:00Z', page);
  // An interview is dated by its own file and its cast's record files, never by the cast's stories, events or
  // evidence: none of that is on its page. Weekly Thing is in the cast, and its story file is newer.
  const interview = model.interviews.find((item) => item.cast.some((thing) => thing.id === 'weekly-thing'))!;
  assert.ok(interview.cast.some((thing) => thing.id === 'weekly-thing'));
  assert.equal(lastmod(interview.page), '2026-11-05T00:00:00Z');
  assert.equal(lastmod('/interviews/'), '2026-11-05T00:00:00Z');
  assert.equal(lastmod('/about/'), '2026-11-05T00:00:00Z', 'the about page quotes the interview');
  assert.equal(lastmod('/things/weekly-thing/'), '2099-01-01T00:00:00Z', 'the thing page still shows its story');
  // One post here happened on the very day this model is built, so its date is the build's.
  const today = new Set(model.posts.filter((post) => toInstant(post.date) === w3c(model.generated)).map((p) => p.page));
  for (const entry of entries)
    if (!today.has(new URL(entry.loc).pathname)) assert.notEqual(entry.lastmod, w3c(model.generated), entry.loc);
  // A list is as new as the newest thing it lists.
  const newestThing = model.things
    .map((thing) => lastmod(thing.page)!)
    .sort()
    .at(-1);
  assert.equal(lastmod('/search/'), newestThing);
  assert.equal(lastmod('/things/'), newestThing);
  // A year's page is as new as its file, its events and the records of its things.
  const quiet = model.years.find((y) => y.year === 2026)!;
  assert.ok(Date.parse(lastmod(quiet.page)!) >= Date.parse('2026-10-02T00:00:00Z'));
  assert.equal(entries.filter((entry) => entry.loc.includes('/topics/')).length, 0, 'a topic is a filter, not a page');
  assert.equal(w3c('2026-10'), '2026-10-01T12:00:00Z');
  assert.equal(w3c('2026-10-27T21:03:11-05:00'), '2026-10-28T02:03:11Z');
});

test('a picture is offered at widths no wider than its source, named by its bytes and the recipe', () => {
  assert.deepEqual(widthsFor(200, 100), [200], 'a small image is never enlarged');
  assert.deepEqual(widthsFor(1280, 800), [360, 720, 900, 1080, 1280], 'its own width tops the list');
  assert.deepEqual(widthsFor(1206, 2622), [360, 720, 900, 1080, 1206]);
  assert.deepEqual(widthsFor(3000, 2250), [360, 720, 900, 1080, 1440], '4:3 and up to it stops at 1440');
  assert.deepEqual(widthsFor(400, 300), [400], 'a step within a tenth of the top is left out');
  // A wide image covers a 4:3 box at its height, so its widest copy grows with it, never past its own width.
  assert.deepEqual(widthsFor(2800, 480), [360, 720, 900, 1080, 1440, 2160, 2800]);
  assert.equal(widthsFor(3936, 1444).at(-1), Math.round(1440 * (3936 / 1444 / (4 / 3))));

  const source: ImageSource = {
    path: 'content/artifacts/x/Some File.PNG',
    sha256: 'ab'.repeat(32),
    width: 1600,
    height: 900
  };
  const shown = picture(source);
  assert.equal(shown.width, 1600);
  assert.equal(shown.height, 900);
  assert.match(shown.src, /^\/assets\/img\/some-file-[0-9a-f]{10}-720\.webp$/, 'src is the 720 copy');
  assert.equal(shown.srcset.split(', ').length, shown.renditions.length);
  for (const r of shown.renditions) {
    assert.ok(shown.srcset.includes(`${r.file} ${r.width}w`));
    assert.equal(r.height, Math.round((900 * r.width) / 1600), 'every copy keeps the shape');
  }
  const changed = picture({ ...source, sha256: 'cd'.repeat(32) });
  assert.notEqual(changed.src, shown.src, 'new bytes are a new name, as the immutable cache needs');
  assert.equal(picture({ ...source }).src, shown.src, 'the same bytes, the same name');

  const share = shareImage(source, 'Words');
  assert.deepEqual([share.width, share.height, share.alt], [1200, 675, 'Words']);
  assert.match(share.src, /-share\.jpg$/);
  assert.deepEqual(
    [
      shareImage({ ...source, width: 600, height: 2000 }, '').width,
      shareImage({ ...source, width: 600, height: 2000 }, '').height
    ],
    [360, 1200],
    'a tall image fits 1200 high'
  );
  assert.equal(shareImage({ ...source, width: 300, height: 200 }, '').width, 300, 'never enlarged');
  assert.ok(keepsOriginal('spin.GIF') && !keepsOriginal('still.png'), 'a GIF may be animated and is shown as it is');

  const jobs = imageJobs([shown, share, picture({ ...source })]);
  assert.equal(jobs.length, 1, 'one job per source');
  assert.equal(jobs[0].renditions.length, shown.renditions.length + 1, 'each file once');
});

test('a thing’s face is its screenshot, else its artifact image that best fits a share card', () => {
  const art = (file: string, width: number, height: number): SiteArtifact & { face: ReturnType<typeof shareImage> } => {
    const source = { path: `content/artifacts/t/${file}`, sha256: file.padEnd(64, '0'), width, height };
    return {
      file,
      title: file,
      anchor: `artifact-${file}`,
      thing: 't',
      page: `/artifacts/t/${file}/`,
      path: `content/artifacts/t/${file}`,
      post: null,
      src: `/things/t/artifacts/${file}`,
      kind: 'PNG image',
      bytes: 1,
      size: '1 byte',
      image: { src: `/things/t/artifacts/${file}`, width, height, picture: picture(source) },
      face: shareImage(source, file)
    };
  };
  const pick = (...artifacts: ReturnType<typeof art>[]) => faceOf(null, artifacts)?.file;
  assert.equal(pick(art('phone.png', 1170, 2532), art('wide.png', 1600, 1000)), 'wide.png', 'landscape first');
  assert.equal(
    pick(art('strip.png', 2800, 480), art('card.png', 1200, 630)),
    'card.png',
    'near the card’s shape first'
  );
  assert.equal(
    pick(art('strip.png', 2800, 480), art('square.png', 1024, 1024)),
    'strip.png',
    'in listed order within a rank'
  );
  assert.equal(pick(art('logo.png', 200, 100), art('page.png', 500, 312)), 'page.png', 'the largest of the small ones');
  assert.equal(pick(art('first.png', 1170, 2532), art('second.png', 1720, 2746)), 'first.png', 'portraits: the first');
  assert.equal(pick(), undefined);
  // A face the record names wins over the ranking, and over a captured front page.
  const legs = art('legs.png', 1500, 900);
  const likeness = art('likeness.jpg', 2400, 1400);
  assert.equal(faceOf(null, [legs, likeness])?.file, 'legs.png');
  assert.equal(faceOf(null, [legs, likeness], 'likeness.jpg')?.file, 'likeness.jpg', 'the named artifact');
  const thingy = model.things.find((t) => t.id === 'thingy-model')!;
  assert.equal(
    thingy.face?.file,
    'likeness-comparison-v04.jpg',
    'Thingy Model shares the illustration beside the model'
  );
  const withShot = model.things.find((t) => t.screenshot && t.artifacts.some((a) => a.image));
  if (withShot) assert.equal(withShot.face?.from, 'screenshot', 'a captured front page wins');
  // Every thing with something to show has a face, and the model names every copy the pages use.
  const named = new Set(model.images.flatMap((job) => job.renditions.map((r) => r.file)));
  for (const thing of model.things) {
    if (thing.screenshot || thing.artifacts.some((a) => a.image)) assert.ok(thing.face, `${thing.id} has a face`);
    else assert.equal(thing.face, null);
    if (thing.face) assert.ok(named.has(thing.face.src), `${thing.id}: its share image is made`);
    if (thing.face) assert.ok(thing.face.width <= 1200);
    for (const file of [
      ...(thing.screenshot?.picture.renditions ?? []),
      ...thing.artifacts.flatMap((a) => a.image?.picture?.renditions ?? [])
    ])
      assert.ok(named.has(file.file), `${thing.id}: ${file.file} is made`);
  }
  assert.equal(
    named.size,
    model.images.reduce((sum, job) => sum + job.renditions.length, 0),
    'each file once'
  );
});

test('the build writes each copy at its size, and a second build takes them from the cache', async () => {
  const output = mkdtempSync(join(tmpdir(), 'xyz-images-'));
  const cache = join(output, 'cache');
  try {
    const velo = model.things.find((t) => t.id === 'velotweets')!;
    const jobs = model.images.filter((job) => job.source.path.startsWith('content/artifacts/velotweets/'));
    assert.ok(jobs.length > 0);
    const first = await writeImages(jobs, join(output, 'site'), cache);
    assert.equal(first.made, first.copied);
    for (const rendition of jobs.flatMap((job) => job.renditions)) {
      const size = imageSize(readFileSync(join(output, 'site', rendition.file)));
      assert.deepEqual(size, { width: rendition.width, height: rendition.height }, rendition.file);
    }
    assert.ok(velo.face);
    const again = await writeImages(jobs, join(output, 'again'), cache);
    assert.deepEqual(again, { made: 0, copied: first.copied });
  } finally {
    rmSync(output, { recursive: true, force: true });
  }
});
