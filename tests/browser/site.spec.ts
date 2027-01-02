import { test, expect, type Page } from '@playwright/test';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { llmsShapeProblems } from '../llms-shape';
import { imageSize } from '../../collection/artifacts';
import { fitsViewport, watchErrors } from './helpers';

type Thing = {
  id: string;
  title: string;
  summary: string;
  collection: string;
  page: string;
  started?: string | null;
  ended?: string | null;
  body?: string;
  status: string;
  topics: string[];
  sources: { kind: string }[];
  bundles?: { id: string; title: string; caption?: string }[];
  artifacts?: {
    file: string;
    title: string;
    url: string;
    page: string;
    post?: string;
    preview?: string;
    bundle?: string;
  }[];
  screenshot?: { url: string };
  gadget?: { title: string; summary: string };
};
type Output = {
  featured: string[];
  things: Thing[];
  topics: { id: string; title: string }[];
  // The posts, under the name the file has always had for them.
  history: {
    id: string;
    title: string;
    summary: string;
    date: string;
    kind: string;
    things: string[];
    page: string;
    markdown: string;
    artifacts?: string[];
    body?: string;
  }[];
  stories: { id: string; title: string; page: string; things: string[]; events: string[] }[];
  interviews: {
    id: string;
    title: string;
    page: string;
    session: number;
    pull: { n: number; words: string };
    questions: { n: number; title: string; url: string; things: string[] }[];
  }[];
};
const {
  featured,
  things,
  topics,
  history: posts,
  stories,
  interviews
} = JSON.parse(readFileSync('_site/things.json', 'utf8')) as Output;
type SharedSite = { id: string; strip_label: string; url: string; in_sites_strip: boolean };
type Owner = { name: string; url: string; avatar: string; note: string; rel_me: string[] };
const shared = JSON.parse(readFileSync('data/sites.json', 'utf8')) as { owner: Owner; sites: SharedSite[] };
const stripSites = shared.sites.filter((site) => site.in_sites_strip);
// The strip contract's colour marks (thingelstad.com AGENTS.md, "The sites strip"); the blog stays ink.
const stripColours = {
  www: 'rgb(22, 22, 26)',
  weekly: 'rgb(26, 94, 182)',
  another: 'rgb(179, 18, 63)',
  thingy: 'rgb(181, 70, 26)',
  xyz: 'rgb(29, 115, 72)'
};
const { owner } = shared;
// The other strip sites, whose links from here carry ?ref=xyz-<placement>.
const sisterHosts = stripSites.filter((site) => site.id !== 'xyz').map((site) => new URL(site.url).hostname);

// Keep CI visits out of analytics. The embed is intercepted, never loaded.
let analyticsRequests = 0;
test.beforeEach(async ({ page }) => {
  analyticsRequests = 0;
  await page.route('https://tinylytics.app/**', (route) => {
    analyticsRequests++;
    return route.fulfill({ contentType: 'text/javascript', body: '' });
  });
  // Every page links Jamie's other sites in the sites strip; a test never loads a live one.
  await page.route(
    (url) => url.hostname !== '127.0.0.1' && url.hostname !== 'tinylytics.app',
    (route) => route.abort('blockedbyclient')
  );
});

test('the index lists every thing with its status and leads to its page', async ({ page }) => {
  const errors = watchErrors(page);
  await page.goto('/');
  await expect(page.locator('.collection .thing-line')).toHaveCount(things.length);
  for (const status of ['active', 'dormant', 'retired', 'abandoned', 'archived']) {
    const count = things.filter((thing) => thing.status === status).length;
    if (count) await expect(page.locator(`.legend .status-${status}`)).toContainText(String(count));
  }
  expect(await fitsViewport(page)).toBe(true);
  await page.locator('.collection a.thing-line-title[href="/things/weekly-thing/"]').click();
  await expect(page).toHaveURL(/\/things\/weekly-thing\/$/);
  await expect(page.getByRole('heading', { level: 1 })).toHaveAccessibleName('Weekly Thing');
  await expect(page.locator('.thing-header')).toContainText('May 13, 2017');
  const weekly = things.find((thing) => thing.id === 'weekly-thing')!;
  await expect(page.locator('.source-list .source')).toHaveCount(weekly.sources.length);
  await expect(page.locator('.sources')).not.toContainText('evidence');
  expect(await fitsViewport(page)).toBe(true);
  expect(errors).toEqual([]);
  expect(analyticsRequests).toBeGreaterThan(0);
  // One shared Tinylytics script, keyed by data-site, with no query parameters.
  await expect(page.locator('script[src*="tinylytics.app"]')).toHaveCount(1);
  await expect(
    page.locator('script[src="https://tinylytics.app/js/script.js"][data-site="jyQF-tKd4sG-MEeyxvik"][defer]')
  ).toHaveCount(1);
});

test('the featured shelf leads the front page, its links measured where Tinylytics counts the site', async ({
  page
}) => {
  await page.goto('/');
  const cards = page.locator('.featured .feature');
  const titles = featured.map((id) => things.find((thing) => thing.id === id)!.title);
  await expect(cards.locator('h3')).toHaveText(titles);
  const shelf = await page.locator('.featured').boundingBox();
  const index = await page.locator('.collection').first().boundingBox();
  expect(shelf!.y).toBeLessThan(index!.y);
  const links = await cards.evaluateAll((items) =>
    items.map((item) => ({
      visit: item.querySelector('.feature-visit')?.getAttribute('href') ?? null,
      cover: item.querySelector('.feature-cover')!.getAttribute('href')
    }))
  );
  const refs = links.map((link) => link.visit && new URL(link.visit).searchParams.get('ref'));
  expect(refs).toContain('xyz-featured');
  for (const [i, link] of links.entries()) {
    expect(refs[i] === null || refs[i] === 'xyz-featured', link.visit!).toBe(true);
    if (link.visit && new URL(link.visit).hostname === 'github.com') expect(refs[i]).toBeNull();
    expect(new URL(link.cover!).searchParams.get('ref')).toBe(refs[i]);
  }
  expect(await fitsViewport(page)).toBe(true);
  await cards.locator('h3 a').first().click();
  await expect(page).toHaveURL(new RegExp(`/things/${featured[0]}/$`));
});

test('every page opens with the sites strip, this site current', async ({ page }) => {
  const errors = watchErrors(page);
  const phone = page.viewportSize()!.width <= 640;
  for (const [path, status] of [
    ['/', 200],
    ['/things/weekly-thing/', 200],
    ['/all/', 200],
    ['/things/nothing-here/', 404]
  ] as const) {
    const response = await page.goto(path);
    expect(response?.status(), path).toBe(status);
    const strip = page.getByRole('navigation', { name: 'Jamie Thingelstad' });
    await expect(strip).toBeVisible();
    expect(await page.evaluate(() => document.querySelector('body > .skip + *')?.className), path).toBe('sites-strip');
    const links = strip.getByRole('link');
    await expect(links).toHaveCount(stripSites.length + 1);
    // All Things ends the strip, outside the list, the same on every page; on /all/ it is the page you are on.
    const all = strip.locator('.sites-strip__list + a.sites-strip__all');
    await expect(all).toHaveText('All Things');
    await expect(all).toHaveAttribute('href', 'https://thingelstad.xyz/all/?ref=sites-strip-xyz');
    await expect(all).toHaveCSS('color', 'rgb(22, 22, 26)');
    await expect(all).toHaveCSS('text-decoration-line', path === '/all/' ? 'none' : 'underline');
    if (path === '/all/') await expect(all).toHaveAttribute('aria-current', 'page');
    else await expect(all).not.toHaveAttribute('aria-current');
    await expect(all).toBeInViewport();
    for (const [index, site] of stripSites.entries()) {
      await expect(links.nth(index)).toHaveAttribute('href', `${site.url}?ref=sites-strip-xyz`);
      await expect(links.nth(index)).toHaveText(site.strip_label);
    }
    const current = strip.locator('[aria-current="true"]');
    await expect(current).toHaveCount(1);
    await expect(current).toHaveText('Projects');
    await expect(strip.locator('.sites-strip__item--current')).toHaveClass(/\bsites-strip__item--xyz\b/);
    await expect(strip).toHaveCSS('background-color', 'rgb(243, 243, 245)');
    for (const [id, color] of Object.entries(stripColours)) {
      await expect(strip.locator(`.sites-strip__item--${id} a`), `${path}: ${id}`).toHaveCSS('color', color);
    }
    await expect(strip.locator('.sites-strip__label')).toBeVisible({ visible: !phone });
    const rows = await strip
      .locator('.sites-strip__item')
      .evaluateAll((items) => items.map((item) => item.getBoundingClientRect().top));
    if (phone) {
      expect(new Set(rows).size, 'one row that scrolls sideways on a phone').toBe(1);
      // The list scrolls under All Things, which stays at the row's right end.
      await strip.locator('.sites-strip__list').evaluate((list) => (list.scrollLeft = list.scrollWidth));
      const listBox = (await strip.locator('.sites-strip__list').boundingBox())!;
      const allBox = (await all.boundingBox())!;
      expect(allBox.x).toBeGreaterThanOrEqual(listBox.x + listBox.width - 7);
      await expect(all).toBeInViewport({ ratio: 1 });
    }
    expect((await strip.boundingBox())!.height).toBeGreaterThanOrEqual(40);
    expect(await fitsViewport(page), path).toBe(true);
  }
  expect(errors).toEqual([]);
});

test('All Things links every live thing straight to its site, in compact columns', async ({ page }) => {
  const errors = watchErrors(page);
  await page.goto('/all/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('All Things');
  const links = page.locator('.all-group li a');
  expect(await links.count()).toBeGreaterThan(10);
  const rows = await links.evaluateAll((items) =>
    items.map((item) => ({
      visit: (item as HTMLAnchorElement).href,
      tagline: item.parentElement!.querySelector('.all-tagline')?.textContent?.trim() ?? ''
    }))
  );
  for (const row of rows) {
    expect(new URL(row.visit).hostname, row.visit).not.toBe('github.com');
    expect([null, 'xyz-all']).toContain(new URL(row.visit).searchParams.get('ref'));
    expect(row.tagline, `${row.visit} has its tagline under it`).toBeTruthy();
  }
  // Publishing reads in the strip's order.
  await expect(page.locator('#publishing li a')).toHaveText([
    'Jamie Thingelstad blog',
    'Weekly Thing',
    'Another Thing',
    'Linking Things',
    'Things I’ve built',
    'Ask Thingy',
    'thingelstad.com MCP'
  ]);
  expect(rows.map((row) => new URL(row.visit).searchParams.get('ref'))).toContain('xyz-all');
  for (const href of await page.locator('.all-group h2 a').evaluateAll((a) => a.map((x) => x.getAttribute('href'))))
    expect(href).toMatch(/^\/things\/\?collection=[a-z0-9-]+$/);
  // Compact: on a desktop the whole list, a line under each name, still fits in about one screen.
  if (page.viewportSize()!.width >= 1024)
    expect((await page.locator('.all-columns').boundingBox())!.height).toBeLessThan(900);
  expect(await page.locator('main [class^="h-"], main [class*=" h-"]').count(), 'a jump list, not a feed').toBe(0);
  expect(await fitsViewport(page)).toBe(true);
  expect(errors).toEqual([]);
});

// Dark follows the system setting. The strip takes the contract's dark values, the --jt-*-text colours.
const darkStripColours = {
  www: 'rgb(236, 236, 240)',
  weekly: 'rgb(120, 172, 242)',
  another: 'rgb(245, 138, 163)',
  thingy: 'rgb(243, 162, 116)',
  xyz: 'rgb(116, 211, 160)'
};

test('dark mode follows the system: a dark paper, light ink, and the strip in its dark values', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark' });
  for (const path of ['/', '/things/mb/', '/search/', '/years/2026/']) {
    await page.goto(path);
    await expect(page.locator('html'), path).toHaveCSS('background-color', 'rgb(23, 21, 18)');
    await expect(page.locator('html'), path).toHaveCSS('color', 'rgb(236, 231, 220)');
    const strip = page.getByRole('navigation', { name: 'Jamie Thingelstad' });
    await expect(strip).toHaveCSS('background-color', 'rgb(30, 30, 35)');
    for (const [id, color] of Object.entries(darkStripColours)) {
      await expect(strip.locator(`.sites-strip__item--${id} a`), `${path}: ${id}`).toHaveCSS('color', color);
    }
  }
  await expect(page.locator('meta[name="theme-color"][media="(prefers-color-scheme: dark)"]')).toHaveAttribute(
    'content',
    '#171512'
  );
  await page.goto('/search/');
  await expect(page.locator('#search-input, .search-row input').first()).toHaveCSS(
    'background-color',
    'rgb(15, 14, 12)'
  );
});

test('the header links keep to one row at every width, scrolling only below 360px', async ({ page }) => {
  await page.goto('/search/');
  await page.evaluate(() => document.fonts.ready);
  for (const width of [1536, 820, 500, 430, 410, 409, 390, 375, 360, 350, 320]) {
    await page.setViewportSize({ width, height: 800 });
    const nav = await page.evaluate(() => {
      const nav = document.querySelector('.site-header nav')!;
      const tops = [...nav.querySelectorAll('a')].map((a) => Math.round(a.getBoundingClientRect().top));
      return { rows: new Set(tops).size, overflow: nav.scrollWidth - nav.clientWidth };
    });
    expect(nav.rows, `${width}px: one row`).toBe(1);
    if (width >= 360) expect(nav.overflow, `${width}px: every link fits`).toBeLessThanOrEqual(0);
    expect(await fitsViewport(page), `${width}px`).toBe(true);
  }
});

test('the favicon is the green T, versioned by its content', async ({ page }) => {
  await page.goto('/');
  const href = await page.locator('head link[rel="icon"]').getAttribute('href');
  expect(href).toMatch(/^\/favicon\.svg\?v=[0-9a-f]{10}$/);
  const icon = await page.request.get(href!);
  expect(icon.ok()).toBe(true);
  expect(icon.headers()['content-type']).toBe('image/svg+xml');
  const svg = await icon.body();
  expect(svg.toString()).toContain('fill="#1d7348"');
  expect(createHash('sha256').update(svg).digest('hex').slice(0, 10)).toBe(href!.split('?v=')[1]);
});

test('a website thing shows its front page and page views', async ({ page }) => {
  const errors = watchErrors(page);
  await page.goto('/things/r-w-book-club/');
  const shot = page.locator('.screenshot img');
  await shot.scrollIntoViewIfNeeded();
  await expect(shot).toHaveAttribute('alt', /^The front page of rwbookclub\.com on /);
  // Drawn from the smaller copies at the capture's own shape.
  await expect(shot).toHaveAttribute('width', '1280');
  await expect(shot).toHaveAttribute('srcset', /\/assets\/img\/rwbookclub-com-[0-9a-f]{10}-720\.webp 720w/);
  await expect
    .poll(() => shot.evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth))
    .toBeGreaterThan(0);
  await expect(page.locator('.screenshot a')).toHaveAttribute('href', 'https://rwbookclub.com/');
  await expect(page.locator('.facts .views')).toContainText('in the twelve months to');
  await expect(page.locator('.facts .views .sparkline-views')).toBeVisible();
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
    'content',
    /\/assets\/img\/rwbookclub-com-[0-9a-f]{10}-share\.jpg$/
  );
  expect(await fitsViewport(page)).toBe(true);
  // A thing that lives at a page inside a site shows that page, and never the site's page views.
  await page.goto('/things/oliver/');
  await expect(page.locator('.screenshot img')).toHaveAttribute('alt', /^The page rwbookclub\.com\/oliver on /);
  await expect(page.locator('.screenshot a')).toHaveAttribute('href', 'https://rwbookclub.com/oliver/');
  await expect(page.locator('.screenshot figcaption')).not.toContainText('collector');
  await expect(page.locator('.facts .views')).toHaveCount(0);
  await page.goto('/things/elixir-bot/');
  await expect(page.locator('.screenshot')).toHaveCount(0);
  await expect(page.locator('meta[property="og:image"]')).toHaveCount(0);
  await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute('content', 'summary');
  // A page that is no thing's own shares this site's front page.
  for (const path of ['/', '/years/', '/things/']) {
    await page.goto(path);
    await expect(page.locator('meta[property="og:image"]'), path).toHaveAttribute(
      'content',
      /^https:\/\/thingelstad\.xyz\/assets\/img\/thingelstad-xyz-[0-9a-f]{10}-share\.jpg$/
    );
  }
  expect(errors).toEqual([]);
});

test('a thing whose site is gone shows the Internet Archive’s capture, dated and linked', async ({ page }) => {
  const errors = watchErrors(page);
  await page.goto('/things/thinglesbot/');
  const capture = 'https://web.archive.org/web/20110209234653/http://thinglesbot.com/';
  const shot = page.locator('.screenshot img');
  await shot.scrollIntoViewIfNeeded();
  await expect(shot).toHaveAttribute(
    'alt',
    'The front page of thinglesbot.com as the Internet Archive captured it on Feb 9, 2011'
  );
  await expect(shot).toHaveAttribute(
    'srcset',
    /\/assets\/img\/web-archive-org-web-20110209234653-[^ ]+-720\.webp 720w/
  );
  await expect
    .poll(() => shot.evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth))
    .toBeGreaterThan(0);
  const caption = page.locator('.screenshot figcaption');
  await expect(caption).toHaveText('thinglesbot.com as the Internet Archive captured it on Feb 9, 2011.');
  await expect(caption.locator('a')).toHaveAttribute('href', capture);
  // The caption's link reads as part of its sentence: it never takes the picture's frame.
  await expect(caption.locator('a')).toHaveCSS('display', 'inline');
  await expect(caption.locator('a')).toHaveCSS('border-top-width', '0px');
  await expect(page.locator('.screenshot > a').first()).toHaveAttribute('href', capture);
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
    'content',
    /\/assets\/img\/web-archive-org-web-20110209234653-[^/]+-share\.jpg$/
  );
  expect(errors).toEqual([]);
});

test('a thing’s artifacts are shown, linked, and served as the files they are', async ({ page, request }) => {
  const errors = watchErrors(page);
  const { artifacts } = things.find((thing) => thing.id === 'velotweets')!;
  await page.goto('/things/velotweets/');
  await expect(page.locator('.artifacts h2')).toHaveText('Artifacts #');
  await expect(page.locator('.artifact')).toHaveCount(artifacts!.length);
  // An image is shown as itself; a file a browser cannot show, by its preview; a file with neither, by its name.
  const shown = artifacts!.filter((a) => /\.(png|jpe?g|gif|webp)$/.test(a.file) || a.preview);
  const images = page.locator('.artifact-image img');
  await expect(images).toHaveCount(shown.length);
  for (const image of await images.all()) {
    await image.scrollIntoViewIfNeeded();
    await expect
      .poll(() => image.evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth))
      .toBeGreaterThan(0);
    const box = await image.evaluate((img) => {
      const frame = img.parentElement!.getBoundingClientRect();
      const own = img.getBoundingClientRect();
      return { fits: own.width <= frame.width && own.height <= frame.height, alt: img.getAttribute('alt') };
    });
    expect(box.fits).toBe(true);
    expect(box.alt).toBeTruthy();
  }
  const downloads = page.locator('.artifact-meta a[download]');
  await expect(downloads).toHaveCount(artifacts!.length);
  for (const [i, artifact] of artifacts!.entries()) {
    const href = await downloads.nth(i).getAttribute('href');
    expect(href).toBe(new URL(artifact.url).pathname);
    const response = await request.get(href!);
    expect(response.status(), href!).toBe(200);
    expect(response.headers()['content-type'], href!).toBe(
      artifact.file.endsWith('.png')
        ? 'image/png'
        : artifact.file.endsWith('.zip')
          ? 'application/zip'
          : 'application/octet-stream'
    );
  }
  expect(await fitsViewport(page)).toBe(true);
  await page.goto('/things/elixir-bot/');
  await expect(page.locator('.artifacts')).toHaveCount(0);
  expect(errors).toEqual([]);
});

test('a thing’s bundles each have a heading, an anchor and their own artifacts, in order', async ({
  page,
  request
}) => {
  const errors = watchErrors(page);
  // Bundles are shelves on a thing's page until a post holds one of its artifacts. The example is whichever thing the
  // record still shows that way, so that no thing has to stay without posts to keep this test.
  const shelved = things.find(
    (thing) => (thing.bundles?.length ?? 0) > 1 && thing.artifacts!.every((artifact) => !artifact.post)
  )!;
  const { bundles, artifacts } = shelved;
  const path = new URL(shelved.page).pathname;
  await page.goto(path);
  const sections = page.locator('.artifacts .artifact-bundle');
  await expect(sections).toHaveCount(bundles!.length);
  for (const [i, bundle] of bundles!.entries()) {
    const section = sections.nth(i);
    await expect(section).toHaveAttribute('id', `artifacts-${bundle.id}`);
    await expect(section.locator('h3')).toHaveText(`${bundle.title} #`);
    const own = artifacts!.filter((artifact) => artifact.bundle === bundle.id);
    await expect(section.locator('.artifact')).toHaveCount(own.length);
    await expect(section.locator('.artifact h4')).toHaveCount(own.length);
    const hrefs = await section
      .locator('.artifact-meta a[download]')
      .evaluateAll((links) => links.map((link) => link.getAttribute('href')));
    expect(hrefs).toEqual(own.map((artifact) => new URL(artifact.url).pathname));
  }
  // A bundle's anchor is an address of its own.
  await page.goto(`${path}#artifacts-${bundles![0].id}`);
  await expect(sections.first()).toBeInViewport();
  // Markdown is served as text, to read in the browser.
  const plan = things.flatMap((thing) => thing.artifacts ?? []).find((artifact) => artifact.file.endsWith('.md'))!;
  const response = await request.get(new URL(plan.url).pathname);
  expect(response.headers()['content-type']).toBe('text/plain; charset=utf-8');
  expect(await fitsViewport(page)).toBe(true);
  expect(errors).toEqual([]);
});

test('every section and artifact of a thing has an address, and its # link copies it', async ({ page }) => {
  const errors = watchErrors(page);
  const { id, artifacts, bundles } = things.find((thing) => thing.id === 'road-sign-math')!;
  await page.goto(`/things/${id}/`);
  // The sections are fixed words, never a heading's text, so a retitle never breaks a link someone sent.
  for (const section of ['story', 'build', 'artifacts', 'sources', 'connections', 'related', 'posts'])
    await expect(page.locator(`.thing-main > section[id="${section}"]`), section).toHaveCount(1);
  // Each artifact is named by its file, the same name as its own address, and its # link is that anchor.
  const cards = page.locator('.artifact');
  await expect(cards).toHaveCount(artifacts!.length);
  for (const [i, artifact] of artifacts!.entries()) {
    const card = cards.nth(i);
    await expect(card).toHaveAttribute('id', `artifact-${artifact.file}`);
    const link = card.locator('.artifact-title .permalink');
    await expect(link).toHaveAttribute('href', `#artifact-${artifact.file}`);
    await expect(link).toHaveAccessibleName(
      `Link to ${(await card.locator('.artifact-title').textContent())!.replace(/\s*#\s*$/, '').trim()}`
    );
  }
  for (const bundle of bundles!)
    await expect(page.locator(`[id="artifacts-${bundle.id}"] h3 .permalink`)).toHaveAttribute(
      'href',
      `#artifacts-${bundle.id}`
    );
  // No id is used twice, and every # link on the page lands on something.
  const { duplicates, missing } = await page.evaluate(() => {
    const ids = [...document.querySelectorAll('[id]')].map((element) => element.id);
    const links = [...document.querySelectorAll('a[href^="#"]')].map((a) => a.getAttribute('href')!.slice(1));
    return {
      duplicates: ids.filter((value, i) => ids.indexOf(value) !== i),
      missing: links.filter((value) => value && !ids.includes(value))
    };
  });
  expect(duplicates).toEqual([]);
  expect(missing).toEqual([]);
  // A link to one artifact opens on it, marked on the soft ground, with its # showing.
  const target = artifacts!.at(-1)!;
  await page.goto(`/things/${id}/#artifact-${target.file}`);
  const card = page.locator(`[id="artifact-${target.file}"]`);
  await expect(card).toBeInViewport();
  expect(await card.evaluate((element) => element.matches(':target'))).toBe(true);
  expect(await card.evaluate((element) => getComputedStyle(element).backgroundColor)).not.toBe('rgba(0, 0, 0, 0)');
  await expect(card.locator('.permalink')).toHaveCSS('opacity', '1');
  // A link to a section opens on its heading, in the green.
  await page.goto(`/things/${id}/#posts`);
  await expect(page.locator('#posts h2')).toBeInViewport();
  // The posts were the history, and a link sent to that still opens on them.
  await page.goto(`/things/${id}/#history`);
  await expect(page.locator('#posts h2')).toBeInViewport();
  expect(await fitsViewport(page)).toBe(true);
  expect(errors).toEqual([]);
});

test('a post is one h-entry with its day, its words, its things, its pictures and its source', async ({ page }) => {
  const errors = watchErrors(page);
  const full = posts.find((post) => post.id === 'kubb-throwing-wood-web-4-0-0')!;
  const short = posts.find((post) => !post.body && !post.artifacts)!;
  for (const post of [full, short]) {
    const path = new URL(post.page).pathname;
    await page.goto(path);
    expect((await microformatRoots(page)).toSorted(), path).toEqual(['h-card', 'h-entry']);
    const entry = page.locator('article.h-entry');
    await expect(entry.locator('.p-name'), path).toHaveText(post.title);
    await expect(entry.locator('.p-summary'), path).toHaveText(post.summary);
    await expect(entry.locator('.dt-published'), path).toHaveAttribute('datetime', post.date);
    await expect(entry.locator('data.u-url'), path).toHaveAttribute('value', post.page);
    await expect(page.locator('link[rel="canonical"]'), path).toHaveAttribute('href', post.page);
    await expect(page.locator('link[type="text/markdown"]'), path).toHaveAttribute(
      'href',
      new URL(post.markdown).pathname
    );
    // Its things stand beside it in a wide window and under its title in a narrow one, never both.
    await expect(page.locator('.post-tags a:visible, .post-things a:visible'), path).toHaveCount(post.things.length);
    await expect(entry.locator('.e-content img'), path).toHaveCount(post.artifacts?.length ?? 0);
    expect(await fitsViewport(page), path).toBe(true);
  }
  await page.goto(new URL(full.page).pathname);
  await page.locator('.post-figure figcaption a').first().click();
  await expect(page).toHaveURL(new RegExp(`${new URL(full.artifacts![0]).pathname}$`));
  expect(errors).toEqual([]);
});

test('an artifact’s page shows it, says where it is from, and opens and downloads the file', async ({
  page,
  request
}) => {
  const errors = watchErrors(page);
  await page.goto('/artifacts/kubb-throwing-wood-web/the-hand.png/');
  const file = '/things/kubb-throwing-wood-web/artifacts/the-hand.png';
  await expect(page.locator('.artifact-full')).toHaveAttribute('href', file);
  await expect(page.locator('.artifact-actions a[download]')).toHaveAttribute('href', file);
  expect((await request.get(file)).headers()['content-type']).toBe('image/png');
  await expect(page.locator('.artifact-siblings li')).toHaveCount(5);
  await expect(page.locator('.artifact-siblings a[aria-current="page"]')).toHaveText('The hand, in the lesson');
  await page.locator('.artifact-about dd a').first().click();
  await expect(page).toHaveURL(/\/posts\/kubb-throwing-wood-web-4-0-0\/$/);
  // A document is read on its page, without its own title a second time.
  await page.goto('/artifacts/kubb-throwing-wood/woodcut-spec.md/');
  await expect(page.locator('h1')).toHaveCount(1);
  await expect(page.locator('.artifact-document h2').first()).toBeVisible();
  expect(await fitsViewport(page)).toBe(true);
  expect(errors).toEqual([]);
});

test('an artifact or bundle that moved into a post is still where its old address points', async ({ page }) => {
  const web = things.find((thing) => thing.id === 'kubb-throwing-wood-web')!;
  await page.goto('/things/kubb-throwing-wood-web/');
  const ids = new Set(
    await page.locator('.thing-main [id]').evaluateAll((elements) => elements.map((element) => element.id))
  );
  for (const artifact of web.artifacts!) expect(ids, artifact.file).toContain(`artifact-${artifact.file}`);
  await page.goto('/things/kubb-throwing-wood-web/#artifact-the-hand.png');
  await expect(page.locator('.post-row', { has: page.locator('[id="artifact-the-hand.png"]') })).toBeInViewport();
  await expect(page.locator('.artifact-picks li')).toHaveCount(3);
});

test('connections link both ways and topics gather their things', async ({ page }) => {
  await page.goto('/things/elixir-bot/');
  await expect(page.locator('.facts .status-retired')).toBeVisible();
  await page.locator('.connection-list').getByRole('link', { name: 'Elixir', exact: true }).first().click();
  await expect(page).toHaveURL(/\/things\/elixir\/$/);
  await expect(page.locator('.connection-list')).toContainText('Elixir Bot');
  await page.locator('.facts').getByRole('link', { name: 'Agents' }).click();
  await expect(page).toHaveURL(/\/things\/\?topic=agents$/);
  const members = things.filter((thing) => thing.topics.includes('agents'));
  await expect(page.locator('.thing-line:visible')).toHaveCount(members.length);
  await expect(page.locator('[data-filter-axis="topic"] [data-value="agents"]')).toHaveAttribute(
    'aria-pressed',
    'true'
  );
  await expect(page.locator('[data-filter-when="topic:agents"]')).toBeVisible();
  await expect(page.locator('.topics-list dt')).toHaveCount(topics.length);
});

test('things are listed by collection and narrow by status, kind and topic, kept in the address', async ({ page }) => {
  const errors = watchErrors(page);
  await page.goto('/things/');
  await expect(page.locator('.site-header nav a[aria-current="page"]')).toHaveText('Things');
  await expect(page.locator('.thing-line')).toHaveCount(things.length);
  await expect(page.locator('[data-filter-status]')).toHaveText(`Showing ${things.length} of ${things.length}`);
  expect(await fitsViewport(page)).toBe(true);
  const dormant = things.filter((thing) => thing.status === 'dormant');
  await page.locator('[data-filter-axis="status"] [data-value="dormant"]').click();
  await expect(page).toHaveURL(/\?status=dormant$/);
  await expect(page.locator('.thing-line:visible')).toHaveCount(dormant.length);
  await expect(page.locator('[data-filter-status]')).toHaveText(`Showing ${dormant.length} of ${things.length}`);
  await expect(page.locator('.things-group:visible')).toHaveCount(new Set(dormant.map((t) => t.collection)).size);
  // A combination nothing matches says so, and clearing one brings the list back.
  await page.locator('[data-filter-axis="topic"] [data-value="mediawiki"]').click();
  await expect(page).toHaveURL(/\?status=dormant&topic=mediawiki$/);
  if ((await page.locator('.thing-line:visible').count()) === 0)
    await expect(page.locator('[data-filter-none]')).toBeVisible();
  await page.locator('[data-filter-axis="status"] [data-value=""]').click();
  await page.locator('[data-filter-axis="topic"] [data-value=""]').click();
  await expect(page).toHaveURL(/\/things\/$/);
  await expect(page.locator('.thing-line:visible')).toHaveCount(things.length);
  // An address with an unknown value shows everything rather than nothing.
  await page.goto('/things/?topic=not-a-topic');
  await expect(page.locator('.thing-line:visible')).toHaveCount(things.length);
  expect(errors).toEqual([]);
});

test('years chart the record, and each year opens what started, ended and happened', async ({ page }) => {
  const errors = watchErrors(page);
  await page.goto('/years/');
  await expect(page.locator('.site-header nav a[aria-current="page"]')).toHaveText('Years');
  const now = new Date().getUTCFullYear();
  const rows = page.locator('.year-row');
  await expect(rows.first()).toHaveAttribute('id', `y${now}`);
  await expect(rows.first().locator('.year-row-line')).toContainText(/^\d+ alive/);
  await expect(rows.first().locator('.year-bars')).toHaveAttribute('aria-label', /^\d+ alive/);
  // The newest year that started something: early in January the first row has nothing new to draw.
  const started = rows.filter({ has: page.locator('.bar-new') }).first();
  for (const bar of ['.bar-already', '.bar-new'])
    expect((await started.locator(bar).boundingBox())!.width, `${bar} is drawn`).toBeGreaterThan(4);
  expect(await fitsViewport(page)).toBe(true);
  await page.goto('/years/2026/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('2026');
  await expect(page.locator('#started .shelf-card').first()).toBeVisible();
  await expect(page.locator('#work .work-tile').first()).toContainText('commits');
  const year = posts.filter((post) => post.date.startsWith('2026'));
  await expect(page.locator('#ledger .post-row')).toHaveCount(year.length);
  expect(await fitsViewport(page)).toBe(true);
  const kind = year[0].kind;
  await page.locator(`[data-filter-axis="kind"] [data-value="${kind}"]`).click();
  await expect(page.locator('#ledger .post-row:visible')).toHaveCount(year.filter((p) => p.kind === kind).length);
  await page.locator('.year-nav a[rel="prev"]').click();
  await expect(page).toHaveURL(/\/years\/2025\/$/);
  await page.goto('/years/2003/');
  await expect(page.locator('.year-nav a[rel="prev"]')).toHaveCount(0);
  expect(errors).toEqual([]);
});

test('the old pages’ fragments reach the post or the year they name', async ({ page }) => {
  // CloudFront redirects /history/, /timeline/ and /activity/ to /years/ and the browser keeps the fragment
  // (tests/deployment.test.ts covers the redirects, which the local server does not run).
  const event = posts[0];
  await page.goto(`/years/#${event.id}`);
  await expect(page).toHaveURL(new RegExp(`/posts/${event.id}/#${event.id}$`));
  await expect(page.locator(`[id="${event.id}"]`)).toBeInViewport();
  await page.goto('/years/#2013');
  await expect(page).toHaveURL(/\/years\/2013\/$/);
  await page.goto('/years/#things-2026');
  await expect(page).toHaveURL(/\/years\/2026\/#work$/);
  await page.goto('/years/#y2013');
  await expect(page).toHaveURL(/\/years\/#y2013$/);
  await expect(page.locator('#y2013')).toBeInViewport();
  await page.goto('/years/#no-such-event');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Years');
});

test('artifacts gather on one page, each leading to a page of its own', async ({ page }) => {
  const errors = watchErrors(page);
  await page.goto('/artifacts/');
  await expect(page.locator('.site-header nav a[aria-current="page"]')).toHaveText('Artifacts');
  const total = things.reduce((sum, thing) => sum + (thing.artifacts?.length ?? 0), 0);
  await expect(page.locator('.lede')).toContainText(`${total} pieces kept from the building`);
  expect(await fitsViewport(page)).toBe(true);
  const shelf = page.locator('[data-shelf]').first();
  const track = shelf.locator('.shelf-track');
  // Three pictures fit a wide window, so the arrows show only where the shelf has more to scroll to.
  await page.setViewportSize({ width: 1280, height: 900 });
  await expect(shelf.locator('.shelf-arrow:not([hidden])')).toHaveCount(0);
  await page.setViewportSize({ width: 700, height: 900 });
  await expect(track).toHaveAttribute('tabindex', '0');
  const before = await track.evaluate((element) => element.scrollLeft);
  await shelf.getByRole('button', { name: /^Later in/ }).click();
  await expect.poll(() => track.evaluate((element) => element.scrollLeft)).toBeGreaterThan(before);
  const figure = shelf.locator('.artifact-figure').first();
  const href = (await figure.getAttribute('href'))!;
  expect(href).toMatch(/^\/artifacts\/[a-z0-9-]+\/[^/]+\/$/);
  await figure.click();
  await expect(page).toHaveURL(new RegExp(`${href.replace(/[.*+?^$()|[\]\\]/g, '\\$&')}$`));
  await expect(page.locator('.artifact-page h1')).toBeVisible();
  expect(errors).toEqual([]);
});

test('a story tells an idea across several things in order, and each thing links its stories', async ({ page }) => {
  const errors = watchErrors(page);
  await page.goto('/stories/');
  await expect(page.locator('.story-card')).toHaveCount(stories.length);
  const first = stories[0];
  const path = new URL(first.page).pathname;
  await page.locator('.story-card h3 a').first().click();
  await expect(page).toHaveURL(new RegExp(`${path}$`));
  await expect(page.locator('h1')).toHaveText(first.title);
  const rows = page.locator('.cast-list .thing-row');
  await expect(rows).toHaveCount(first.things.length);
  await expect(rows.locator('.thing-title')).toHaveText(
    first.things.map((id) => things.find((thing) => thing.id === id)!.title)
  );
  await expect(page.locator('.story-body p').first()).not.toBeEmpty();
  await expect(page.locator('.event-list > li')).toHaveCount(first.events.length);
  expect(await fitsViewport(page)).toBe(true);
  await page.goto(new URL(things.find((thing) => thing.id === first.things[0])!.page).pathname);
  await page.locator('.facts .thing-stories').getByRole('link', { name: first.title }).click();
  await expect(page).toHaveURL(new RegExp(`${path}$`));
  await page.goto('/');
  await expect(page.locator('#stories .story-tile')).toHaveCount(stories.length);
  expect(errors).toEqual([]);
});

test('a thing’s posts lead to their pages, and the machine outputs are reachable', async ({ page }) => {
  const errors = watchErrors(page);
  await page.goto('/things/weekly-thing/');
  await page.locator('.post-rows h3').getByRole('link').first().click();
  await expect(page).toHaveURL(/\/posts\/[a-z0-9-]+\/$/);
  await page.locator('.crumbs a').last().click();
  await expect(page).toHaveURL(/\/years\/\d{4}\/#[a-z0-9-]+$/);
  const anchor = new URL(page.url()).hash.slice(1);
  await expect(page.locator(`#${anchor}`)).toBeInViewport();
  for (const path of [
    '/feed.xml',
    '/feed.json',
    '/activity.xml',
    '/llms.txt',
    '/llms-full.txt',
    '/things.json',
    '/things/weekly-thing.md',
    '/posts/weekly-thing-100.md'
  ]) {
    const response = await page.request.get(path);
    expect(response.ok(), path).toBe(true);
  }
  // The IndexNow key file is plain text whose body is exactly the key (scripts/indexnow.mjs).
  const key = await page.request.get('/79f379d18599eeec9bebf34c9a2a5deb.txt');
  expect(key.headers()['content-type']).toBe('text/plain; charset=utf-8');
  expect(await key.text()).toBe('79f379d18599eeec9bebf34c9a2a5deb');
  // llms.txt as the llmstxt.org reference parser reads it: prose only above the first heading (tests/llms-shape.ts).
  const llms = await page.request.get('/llms.txt');
  expect(llmsShapeProblems(await llms.text())).toEqual([]);
  const missing = await page.request.get('/things/nothing-here/');
  expect(missing.status()).toBe(404);
  expect(errors).toEqual([]);
});

test('a year shows who made the commits, week by week, and each thing keeps its own', async ({ page }) => {
  const errors = watchErrors(page);
  await page.goto('/years/2026/');
  await expect(page.locator('#work')).toContainText('with Claude');
  await expect(page.locator('#work')).toContainText('by Jamie');
  const week = page.locator('.week').first();
  await expect(week).toHaveAttribute('id', /^w-\d{4}-\d{2}-\d{2}$/);
  await expect(week.locator('h3')).toContainText('Week of');
  expect(await fitsViewport(page)).toBe(true);
  const entry = page.locator('.activity-entry .activity-thing').first();
  const title = (await entry.innerText()).trim();
  await entry.click();
  await expect(page.locator('.thing-activity h2')).toHaveText('Activity #');
  await expect(page.getByRole('heading', { level: 1 })).toContainText(title);
  await page.goto('/things/jamie-thingelstad-blog/');
  await expect(page.locator('.thing-activity .year-chart svg')).toHaveAttribute('aria-label', /commits per year from/);
  const recent = page.locator('.thing-activity a.activity-week').first();
  const anchor = (await recent.getAttribute('href'))!;
  expect(anchor).toMatch(/^\/years\/\d{4}\/#w-\d{4}-\d{2}-\d{2}$/);
  await recent.click();
  await expect(page.locator(anchor.slice(anchor.indexOf('#')))).toBeInViewport();
  const feed = await page.request.get('/activity.xml');
  expect(feed.ok()).toBe(true);
  expect(await feed.text()).toContain('<guid isPermaLink="false">activity-');
  expect(errors).toEqual([]);
});

test('connection diagrams are static SVG whose nodes lead to their things', async ({ page }) => {
  const errors = watchErrors(page);
  const phone = page.viewportSize()!.width <= 720;
  await page.goto('/things/mb/');
  const small = page.locator('.connection-diagram svg:visible');
  await expect(small).toHaveCount(1);
  await expect(small).toHaveAccessibleName('Connections of mb');
  expect(await fitsViewport(page)).toBe(true);
  await page.goto('/things/elixir-bot/');
  if (phone) {
    await expect(page.locator('.connection-diagram'), 'a hub too wide for a phone is left to the list').toBeHidden();
  } else {
    await page.locator('.connection-diagram svg:visible a[href="/things/elixir/"]').click();
    await expect(page).toHaveURL(/\/things\/elixir\/$/);
  }
  expect(await fitsViewport(page)).toBe(true);
  expect(errors).toEqual([]);
});

test('an interview session is Jamie in his own words: every question has an address, and its things point at it', async ({
  page
}) => {
  const errors = watchErrors(page);
  await page.goto('/interviews/');
  await expect(page.locator('.session-card')).toHaveCount(interviews.length);
  await expect(page.locator('.still-to-ask a.tag').first()).toBeVisible();
  // Each session pulls out a line of Jamie's, and the line leads to its question.
  for (const session of interviews) {
    const card = page.locator(`.session-card:has(h2 a[href="${new URL(session.page).pathname}"])`);
    await expect(card.locator('.pull a')).toHaveAttribute(
      'href',
      `${new URL(session.page).pathname}#q${session.pull.n}`
    );
  }
  // The index by thing: a thing's name goes to its page, a session's number to the question.
  const row = page.locator('.interview-index li').first();
  await expect(row.locator('> a')).toHaveAttribute('href', /^\/things\//);
  await expect(row.locator('.interview-index-sessions a').first()).toHaveAttribute(
    'href',
    /^\/interviews\/session-\d+\/#q\d+$/
  );
  expect(await fitsViewport(page)).toBe(true);
  const first = interviews.find((session) => session.questions.some((q) => q.things.length))!;
  const path = new URL(first.page).pathname;
  await page.locator(`.session-card h2 a[href="${path}"]`).click();
  await expect(page).toHaveURL(new RegExp(`${path}$`));
  await expect(page.locator('h1')).toHaveText(first.title);
  await expect(page.locator('main')).not.toContainText('as he spoke');
  // The questions list leads to each question, which carries its own # link.
  const isPhone = (page.viewportSize()?.width ?? 1280) <= 768;
  if (isPhone) await page.locator('.toc-fold summary').click();
  const rail = page.locator(isPhone ? '.toc-fold nav' : '.toc');
  expect(await rail.locator('a[href^="#q"]').count()).toBe(first.questions.length);
  const question = first.questions.find((q) => q.things.length)!;
  await rail.locator(`a[href="#q${question.n}"]`).click();
  await expect(page).toHaveURL(new RegExp(`${path}#q${question.n}$`));
  const block = page.locator(`#q${question.n}`);
  await expect(block.locator('h2')).toBeInViewport();
  await expect(block.locator('h2')).toContainText(question.title);
  await expect(block.locator('a.question-number')).toHaveAttribute('href', `#q${question.n}`);
  // The rail marks where the reader is; a phone has no rail on screen.
  if (!isPhone) await expect(rail.locator(`a[href="#q${question.n}"]`)).toHaveAttribute('aria-current', 'true');
  if (!isPhone) {
    // Scrolling back up across a boundary moves the mark back too.
    const later = first.questions.find((q) => q.n > question.n)!;
    await page.locator(`#q${later.n}`).evaluate((node) => node.scrollIntoView());
    await expect(rail.locator(`a[href="#q${later.n}"]`)).toHaveAttribute('aria-current', 'true');
    await page.evaluate(() => window.scrollBy(0, -innerHeight * 0.4));
    await expect(rail.locator(`a[href="#q${question.n}"]`)).toHaveAttribute('aria-current', 'true');
    await page.locator(`#q${question.n}`).evaluate((node) => node.scrollIntoView());
  }
  // Under it, the things the question is about, as tags that lead to their pages.
  const tags = block.locator('.question-things a.tag');
  await expect(tags).toHaveCount(question.things.length);
  await expect(tags.first()).toHaveAttribute(
    'href',
    new URL(things.find((thing) => thing.id === question.things[0])!.page).pathname
  );
  // The transcript's speakers, and no address used twice.
  await expect(block.locator('.turn-thingy img').first()).toHaveAttribute('alt', 'Thingy');
  await expect(block.locator('.turn-jamie img').first()).toHaveAttribute('alt', 'Jamie');
  const ids = await page.locator('[id]').evaluateAll((nodes) => nodes.map((node) => node.id));
  expect(new Set(ids).size, 'each id once').toBe(ids.length);
  expect(await fitsViewport(page)).toBe(true);
  // The session has a Markdown twin.
  const twin = await page.request.get(`/interviews/${first.id}.md`);
  expect(twin.ok()).toBe(true);
  expect(await twin.text()).toContain(`### ${question.n}. `);
  // A thing the session is about links the question from its facts.
  await page.goto(new URL(things.find((thing) => thing.id === question.things[0])!.page).pathname);
  await page
    .locator('.facts .thing-interviews')
    .getByRole('link', { name: `question ${question.n}` })
    .click();
  await expect(page).toHaveURL(new RegExp(`${path}#q${question.n}$`));
  await expect(page.locator(`#q${question.n} h2`)).toBeInViewport();
  expect(errors).toEqual([]);
});

test('the first interview’s old address still reaches each question', async ({ page }) => {
  await page.goto('/interviews/jamie-october-2026/#q9');
  await expect(page).toHaveURL(/\/interviews\/session-2\/#q9$/);
  await expect(page.locator('#q9 h2')).toBeVisible();
  await page.goto('/interviews/jamie-october-2026/#session-4');
  await expect(page).toHaveURL(/\/interviews\/session-4\/$/);
  // With nothing to go on it is a list of the sessions, and it asks not to be indexed.
  await page.goto('/interviews/jamie-october-2026/');
  await expect(page.locator('.interview-moved a')).toHaveCount(interviews.length);
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex');
});

test('Thingy keeps the site: the footer byline and the about page say so, and Jamie stays the author', async ({
  page
}) => {
  await page.goto('/about/');
  await expect(page.locator('.thingy-companion img')).toBeVisible();
  // Around the shop: a tile for each room, and every picture of him from his home.
  const tiles = page.locator('.shop-tiles a');
  await expect(tiles).toHaveCount(9);
  for (const src of await tiles
    .locator('img')
    .evaluateAll((images) => images.map((image) => image.getAttribute('src'))))
    expect(src).toMatch(/^https:\/\/thingy\.thingelstad\.xyz\/character\/latest\/poses\/workshop-[a-z-]+\.webp$/);
  await expect(page.locator('#thingy + p a[href*="/kit/"]')).toHaveAttribute('href', /\?ref=xyz-about$/);
  expect((await page.request.get('/img/thingy-320.png')).headers()['content-type']).toBe('image/png');
  await expect(page.locator('.about p').first()).toContainText('I am Thingy');
  await expect(page.locator('.about').last()).toContainText('Jamie’s decision');
  // The about page quotes the interview and links each quotation to its question.
  const quoted = page.locator('.about a[href*="/interviews/"][href*="#q"]');
  expect(await quoted.count()).toBeGreaterThanOrEqual(3);
  for (const href of await quoted.evaluateAll((links) => links.map((link) => link.getAttribute('href')!))) {
    const [pagePath, anchor] = href.split('#');
    const response = await page.request.get(pagePath);
    expect(response.ok(), href).toBe(true);
    expect(await response.text(), href).toContain(`id="${anchor}"`);
  }
  // The footer on every page: Jamie's h-card, then Thingy's byline with the small portrait, leading to About.
  for (const path of ['/', '/things/weekly-thing/', '/interviews/']) {
    await page.goto(path);
    const footer = page.locator('.site-footer');
    await expect(footer, path).toContainText(`${owner.name} has built, kept by Thingy, his sidekick`);
    const byline = footer.locator('a.thingy-byline');
    await expect(byline, path).toHaveAttribute('href', '/about/');
    const icon = byline.locator('img.thingy');
    await expect(icon, path).toHaveAttribute('alt', '');
    const box = (await icon.boundingBox())!;
    expect([box.width, box.height], path).toEqual([24, 24]);
    await expect(footer.locator('a.h-card'), path).toHaveCount(1);
    expect(await fitsViewport(page), path).toBe(true);
  }
});

test('every page names Jamie with the shared h-card and rel=me links', async ({ page }) => {
  for (const [path, status] of [
    ['/', 200],
    ['/things/weekly-thing/', 200],
    ['/things/nothing-here/', 404]
  ] as const) {
    const response = await page.goto(path);
    expect(response?.status(), path).toBe(status);
    const card = page.locator('.site-footer a.h-card');
    await expect(card).toHaveCount(1);
    await expect(card, 'identity links stay clean').toHaveAttribute('href', owner.url);
    await expect(card).toHaveAttribute('rel', 'me author');
    await expect(card.locator('.p-name')).toHaveText(owner.name);
    // The u-photo stops mf2 parsers implying a url from the href, so the card names it.
    await expect(card.locator('data.u-url')).toHaveAttribute('value', owner.url);
    await expect(card.locator('data.p-note')).toHaveAttribute('value', owner.note);
    const photo = card.locator('img.u-photo');
    await expect(photo).toHaveAttribute('src', owner.avatar);
    await expect(photo).toHaveAttribute('alt', '');
    await expect(photo).toHaveCSS('border-radius', '50%');
    const box = (await photo.boundingBox())!;
    expect([box.width, box.height]).toEqual([24, 24]);
    const name = (await card.locator('.p-name').boundingBox())!;
    expect(
      Math.abs(box.y + box.height / 2 - (name.y + name.height / 2)),
      'the photo sits beside the name'
    ).toBeLessThan(3);
    const relMe = await page
      .locator('head link[rel="me"]')
      .evaluateAll((links) => links.map((link) => link.getAttribute('href')));
    expect(relMe).toEqual(owner.rel_me);
    expect(await fitsViewport(page), path).toBe(true);
  }
});

// The microformats on a page an mf2 parser reads as roots or as a feed's children (h-card, h-entry, h-feed, ...):
// every h-* class except on a property's value, which here is only an entry's p-author h-card.
const microformatRoots = (page: Page) =>
  page.evaluate(() =>
    [...document.querySelectorAll('[class]')]
      .filter((element) => ![...element.classList].some((name) => /^(p|u|dt|e)-/.test(name)))
      .flatMap((element) => [...element.classList].filter((name) => /^h-[a-z]+(-[a-z]+)*$/.test(name)))
  );
// What each entry says beyond its name, url and summary: its author, the owner's hidden h-card with the clean
// identity URL, and no dt-* date (a thing's dates are when it started and ended, not when it was published).
const entryExtras = (entries: Element[]) =>
  entries.map((entry) => ({
    author: [...entry.querySelectorAll('.h-card')].map((card) => ({
      property: card.classList.contains('p-author') && card.parentElement === entry,
      url: card.getAttribute('href'),
      name: card.textContent!.trim(),
      shown: card.checkVisibility()
    })),
    dates: [...entry.querySelectorAll('[class]')].flatMap((element) =>
      [...element.classList].filter((name) => name.startsWith('dt-'))
    )
  }));
const ownerAuthor = { author: [{ property: true, url: owner.url, name: owner.name, shown: false }], dates: [] };

test('a thing page is one h-entry: its title, canonical address, author, summary and story', async ({ page }) => {
  for (const thing of things) {
    const path = new URL(thing.page).pathname;
    await page.goto(path);
    // The entry and the footer's h-card, nothing else, and neither inside the other.
    expect((await microformatRoots(page)).toSorted(), path).toEqual(['h-card', 'h-entry']);
    const entry = page.locator('article.h-entry');
    await expect(page.locator('.h-card .h-entry'), path).toHaveCount(0);
    expect(await entry.evaluateAll(entryExtras), path).toEqual([ownerAuthor]);
    await expect(entry.locator('.p-name'), path).toHaveText(thing.title);
    const canonical = await page.locator('link[rel="canonical"]').getAttribute('href');
    expect(canonical, path).toBe(thing.page);
    await expect(entry.locator('.u-url'), path).toHaveCount(1);
    await expect(entry.locator('data.u-url'), path).toHaveAttribute('value', canonical!);
    // The dates the page shows stay, as the record gives them.
    for (const date of [thing.started, thing.ended].filter(Boolean))
      await expect(entry.locator(`.thing-status-line time[datetime="${date}"]`), path).toBeVisible();
    await expect(entry.locator('.p-summary'), path).toHaveText(thing.summary);
    await expect(entry.locator('.e-content'), path).toHaveCount(thing.body?.trim() ? 1 : 0);
  }
});

test('every list of things is an h-feed of h-entries, one level deep', async ({ page }) => {
  const byPath = new Map(things.map((thing) => [new URL(thing.page).pathname, thing]));
  const collections = [...new Set(things.map((thing) => thing.collection))];
  await page.goto('/');
  const siteTitle = await page.title(); // the front page's title is the site's own
  const lists = [
    { path: '/', feeds: ['Featured', ...collections], entries: featured.length + things.length },
    { path: '/search/', feeds: [siteTitle], entries: things.length },
    { path: '/things/', feeds: collections, entries: things.length },
    {
      path: '/years/2026/',
      feeds: ['Started in 2026'],
      entries: things.filter((thing) => thing.started?.startsWith('2026')).length
    }
  ];
  for (const list of lists) {
    await page.goto(list.path);
    expect(new Set(await microformatRoots(page)), list.path).toEqual(new Set(['h-card', 'h-feed', 'h-entry']));
    const shape = await page.evaluate(() => ({
      // An entry's author is its one h-card, a property; any other microformat inside an entry or feed is nested.
      nested: document.querySelectorAll(
        '.h-entry .h-entry, .h-entry .h-feed, .h-feed .h-feed, .h-feed .h-card:not(.h-entry > .p-author)'
      ).length,
      loose: [...document.querySelectorAll('.h-entry')].filter((entry) => !entry.closest('.h-feed')).length,
      plain: document.querySelectorAll('.thing-row:not(.h-entry), .thing-line:not(.h-entry), .feature:not(.h-entry)')
        .length,
      // Each feed's name: its one p-name outside its entries.
      feeds: [...document.querySelectorAll('.h-feed')].map((feed) =>
        [...feed.querySelectorAll('.p-name')]
          .filter((name) => !name.closest('.h-entry'))
          .map((name) => name.getAttribute('value') ?? name.textContent!.trim())
      )
    }));
    expect(shape.nested, `${list.path}: nothing inside an entry or another feed`).toBe(0);
    expect(shape.loose, `${list.path}: every entry is in a feed`).toBe(0);
    expect(shape.plain, `${list.path}: every row and card is an entry`).toBe(0);
    expect(
      shape.feeds.every((names) => names.length === 1),
      `${list.path}: each feed has one name`
    ).toBe(true);
    expect(shape.feeds.flat().toSorted(), list.path).toEqual(list.feeds.toSorted());
    const entries = await page.locator('.h-entry').evaluateAll((items) =>
      items.map((item) => ({
        name: [...item.querySelectorAll('.p-name')].map((element) => element.textContent!.trim()),
        url: [...item.querySelectorAll('.u-url')].map((element) => element.getAttribute('href')!),
        summary: [...item.querySelectorAll('.p-summary')].map((element) => element.textContent!.trim())
      }))
    );
    expect(entries, list.path).toHaveLength(list.entries);
    for (const entry of entries) {
      const thing = byPath.get(entry.url[0])!;
      expect(thing, `${list.path}: ${entry.url[0]}`).toBeTruthy();
      expect(entry, list.path).toEqual({
        name: [thing.title],
        url: [new URL(thing.page).pathname],
        summary: [thing.summary]
      });
    }
    for (const extras of await page.locator('.h-entry').evaluateAll(entryExtras))
      expect(extras, list.path).toEqual(ownerAuthor);
  }
});

test('each feed is served as the type its head link names, and the sitemap lists every page', async ({ page }) => {
  // The local server sends each file with the type the publish gives it (scripts/publish-plan.mjs).
  await page.goto('/things/weekly-thing/');
  const alternates = await page
    .locator('head link[rel="alternate"]')
    .evaluateAll((links) =>
      links.map((link) => ({ type: link.getAttribute('type')!, href: link.getAttribute('href')! }))
    );
  expect(alternates.map((link) => link.href)).toEqual([
    '/feed.xml',
    '/feed.json',
    '/activity.xml',
    '/things/weekly-thing.md'
  ]);
  for (const { type, href } of alternates) {
    const response = await page.request.get(href);
    expect(response.ok(), href).toBe(true);
    expect(response.headers()['content-type'], href).toBe(`${type}; charset=utf-8`);
  }
  expect(alternates.map((link) => link.type)).toEqual([
    'application/rss+xml',
    'application/feed+json',
    'application/rss+xml',
    'text/markdown'
  ]);
  const sitemap = await page.request.get('/sitemap.xml');
  expect(sitemap.headers()['content-type']).toBe('application/xml; charset=utf-8');
  const sitemapText = await sitemap.text();
  const pages = [...sitemapText.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => new URL(match[1]).pathname);
  expect(new Set(pages).size, 'each page once').toBe(pages.length);
  // Every page carries a W3C datetime of when its content last changed (collection/lastmod.ts).
  const urls = [...sitemapText.matchAll(/<url>([\s\S]*?)<\/url>/g)].map((match) => match[1]);
  expect(urls.length).toBe(pages.length);
  for (const url of urls) {
    const lastmod = url.match(/<lastmod>(\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z)<\/lastmod>/)?.[1];
    expect(lastmod, url).toBeTruthy();
    expect(Date.parse(lastmod!), url).toBeLessThanOrEqual(Date.now());
  }
  // Every page the header links (search among them), every thing.
  const header = await page
    .locator('.site-header nav a')
    .evaluateAll((links) => links.map((link) => link.getAttribute('href')!));
  expect(header).toContain('/search/');
  for (const path of [...header, '/years/2026/', ...[...things, ...posts].map((item) => new URL(item.page).pathname)])
    expect(pages, path).toContain(path);
});

test('links to the other sites carry a ref, and story text keeps its links', async ({ page }) => {
  await page.goto('/things/weekly-thing/');
  const where = page.locator('.thing-status-line').getByRole('link', { name: 'weekly.thingelstad.com/' });
  await expect(where).toHaveAttribute('href', 'https://weekly.thingelstad.com/?ref=xyz-thing');
  await expect(page.locator('.screenshot a')).toHaveAttribute('href', 'https://weekly.thingelstad.com/?ref=xyz-thing');
  for (const path of [
    '/',
    '/things/weekly-thing/',
    '/things/jamie-thingelstad-blog/',
    '/things/thingy/',
    '/years/2026/'
  ]) {
    await page.goto(path);
    const links = await page.locator('a[href^="https://"]').evaluateAll((anchors) =>
      anchors.map((a) => ({
        href: a.getAttribute('href')!,
        story: Boolean(a.closest('.story')),
        strip: Boolean(a.closest('.sites-strip')),
        card: a.classList.contains('h-card')
      }))
    );
    for (const link of links) {
      const url = new URL(link.href);
      if (!sisterHosts.includes(url.hostname) || link.strip || link.card) continue;
      const ref = url.searchParams.get('ref');
      if (link.story) expect(ref, `${path}: story text is content`).toBeNull();
      // Feeds and sitemaps are files, not visits, and stay as the record has them.
      else if (/\.(xml|json)$/.test(url.pathname)) expect(ref, `${path}: ${link.href}`).toBeNull();
      else expect(ref, `${path}: ${link.href}`).toMatch(/^xyz-(thing|source|activity|featured|gadget)$/);
    }
  }
});

test('the shared type: Inter Tight headings, Inter text, nothing under 14px, no design italics, one frame', async ({
  page,
  baseURL
}) => {
  const errors = watchErrors(page);
  const fonts: string[] = [];
  page.on('request', (request) => {
    if (request.resourceType() === 'font') fonts.push(request.url());
  });
  const width = page.viewportSize()!.width;
  const phone = width <= 640;
  for (const [path, status] of [
    ['/', 200],
    ['/things/thingy/', 200],
    ['/things/elixir-bot/', 200],
    ['/things/velotweets/', 200],
    ['/things/yearly-thing-2025/', 200],
    ['/things/', 200],
    ['/years/', 200],
    ['/years/2026/', 200],
    ['/artifacts/', 200],
    ['/posts/kubb-throwing-wood-web-4-0-0/', 200],
    ['/artifacts/kubb-throwing-wood-web/the-hand.png/', 200],
    ['/artifacts/kubb-throwing-wood/woodcut-spec.md/', 200],
    ['/things/kubb-throwing-wood-web/', 200],
    ['/search/?q=wiki', 200],
    ['/things/nothing-here/', 404]
  ] as const) {
    const response = await page.goto(path);
    expect(response?.status(), path).toBe(status);
    if (path.startsWith('/search/')) await expect(page.locator('.search-excerpt').first()).toBeVisible();
    await page.evaluate(() => document.fonts.ready);
    const type = await page.evaluate(() => {
      const describe = (el: Element) => `${el.tagName.toLowerCase()}.${[...el.classList].join('.')}`;
      const small: string[] = [];
      const italic: string[] = [];
      for (const el of document.querySelectorAll('body *')) {
        const own = [...el.childNodes].some((node) => node.nodeType === Node.TEXT_NODE && node.textContent!.trim());
        if (!own || !el.getBoundingClientRect().width) continue;
        const style = getComputedStyle(el);
        if (parseFloat(style.fontSize) < 14) small.push(`${describe(el)} ${style.fontSize}`);
        // Content text (a thing's story, Jamie's own Markdown) keeps its emphasis; the design never slants.
        if (style.fontStyle !== 'normal' && !el.closest('.story')) italic.push(describe(el));
      }
      const h1 = getComputedStyle(document.querySelector('h1')!);
      // Where each band's content starts: the strip, header, main column and footer share one left edge.
      const edges = ['.sites-strip__inner', '.site-header', '.site-main', '.site-footer'].map((selector) => {
        const el = document.querySelector(selector)!;
        return el.getBoundingClientRect().left + parseFloat(getComputedStyle(el).paddingLeft);
      });
      const main = document.querySelector('.site-main')!;
      const mainStyle = getComputedStyle(main);
      return {
        small,
        italic,
        h1: { family: h1.fontFamily, weight: h1.fontWeight, tracking: h1.letterSpacing },
        body: { family: getComputedStyle(document.body).fontFamily, size: getComputedStyle(document.body).fontSize },
        loaded: [...document.fonts].filter((face) => face.status === 'loaded').map((face) => face.family),
        edges,
        column: main.clientWidth - parseFloat(mainStyle.paddingLeft) - parseFloat(mainStyle.paddingRight)
      };
    });
    expect(type.small, `${path}: text under 14px`).toEqual([]);
    expect(type.italic, `${path}: italics outside content`).toEqual([]);
    expect(type.h1.family, path).toMatch(/^"Inter Tight", Inter,/);
    expect(type.h1.weight, path).toBe('800');
    expect(type.body.family, path).toMatch(/^Inter,/);
    expect(type.body.size, path).toBe(phone ? '18px' : '19px');
    expect(type.loaded, path).toEqual(expect.arrayContaining(['Inter', 'Inter Tight']));
    expect(new Set(type.edges).size, `${path}: one left edge`).toBe(1);
    // The shared frame: 1120px less its 24px gutters, or the viewport less its gutters.
    expect(type.column, path).toBe(Math.min(1120, width) - (phone ? 32 : 48));
    expect(await fitsViewport(page), path).toBe(true);
  }
  expect(fonts.length).toBeGreaterThan(0);
  for (const url of fonts) expect(url).toMatch(new RegExp(`^${baseURL}/assets/shared-[0-9a-f]{10}/fonts/inter-`));
  expect(errors).toEqual([]);
});

test('search narrows the list by its words and facets, and keeps them in the address', async ({ page }) => {
  const errors = watchErrors(page);
  const phone = page.viewportSize()!.width < 900;
  const rows = page.locator('.thing-row:visible');
  const status = page.locator('[data-search-status]');
  const chip = (facet: string, value: string) => page.locator(`[data-facet="${facet}"] button[data-value="${value}"]`);
  const count = async (facet: string, value: string) =>
    Number(await chip(facet, value).locator('[data-count]').textContent());
  await page.goto('/search/');
  await expect(status).toHaveText(`All ${things.length} things`);
  await expect(rows).toHaveCount(things.length);
  // The filters sit beside the list on a wide screen and fold into a button on a narrow one.
  const filters = page.locator('[data-search-facets]');
  await expect(filters).toHaveJSProperty('open', !phone);
  if (phone) await filters.locator('summary').click();
  expect(await fitsViewport(page)).toBe(true);

  // Words: each match shows the passage that matched in place of its summary.
  await page.getByRole('searchbox').fill('wiki');
  await expect(status).toContainText(`of ${things.length} things match “wiki”`);
  await expect(page).toHaveURL(/\/search\/\?q=wiki$/);
  const matches = await rows.count();
  expect(matches).toBeGreaterThan(1);
  expect(matches).toBeLessThan(things.length);
  await expect(rows.locator('.search-excerpt mark')).not.toHaveCount(0);
  await expect(rows.locator('.search-excerpt')).toHaveCount(matches);
  await expect(rows.locator('.thing-summary:visible')).toHaveCount(0);

  // A choice shows as many things as its count said, and the other counts follow.
  const retired = await count('status', 'retired');
  expect(retired).toBeGreaterThan(0);
  await chip('status', 'retired').click();
  await expect(chip('status', 'retired')).toHaveAttribute('aria-pressed', 'true');
  await expect(page).toHaveURL(/\?q=wiki&status=retired$/);
  await expect(rows).toHaveCount(retired);
  await expect(page.locator('.thing-row.is-retired:visible')).toHaveCount(retired);
  // A facet is counted without its own choice, so Retired keeps its count and the other statuses say what they add.
  expect(await count('status', 'retired')).toBe(retired);
  expect(await count('status', 'active')).toBeGreaterThan(0);
  await page.getByRole('button', { name: 'Clear' }).click();
  await expect(rows).toHaveCount(things.length);
  await expect(page).toHaveURL(/\/search\/$/);

  // Pagefind shortens a word it does not know until something matches; a nonsense word matches nothing here.
  await page.getByRole('searchbox').fill('avatars');
  await expect(status).toHaveText('Nothing Jamie has built matches “avatars”.');
  await expect(rows).toHaveCount(0);

  // The address carries a search: Python things, newest first, and a bar of the histogram adds a year.
  await page.goto('/search/?language=python&sort=newest');
  const python = await count('language', 'python');
  await expect(rows).toHaveCount(python);
  await expect(page.getByRole('combobox', { name: 'Sort' })).toHaveValue('newest');
  const started = await rows.evaluateAll((items) => items.map((item) => (item as HTMLElement).dataset.started ?? ''));
  expect(started.filter(Boolean)).toEqual(started.filter(Boolean).toSorted().reverse());
  // Filters from the address open the panel on any screen.
  await expect(filters).toHaveJSProperty('open', true);
  const year = page.locator('[data-facet="year"] button.bar:not(:disabled)').last();
  const value = (await year.getAttribute('data-value'))!;
  await year.click();
  await expect(page).toHaveURL(new RegExp(`\\?year=${value}&language=python&sort=newest$`));
  await expect(rows).not.toHaveCount(0);
  for (const when of await rows.evaluateAll((items) => items.map((item) => (item as HTMLElement).dataset.started)))
    expect(when).toMatch(new RegExp(`^${value}`));
  expect(await fitsViewport(page)).toBe(true);
  expect(errors).toEqual([]);
});

test('the legend on the front page leads to search, filtered by status', async ({ page }) => {
  await page.goto('/');
  await page.locator('.legend a.status-dormant').click();
  await expect(page).toHaveURL(/\/search\/\?status=dormant$/);
  const dormant = things.filter((thing) => thing.status === 'dormant').length;
  await expect(page.locator('.thing-row:visible')).toHaveCount(dormant);
  await expect(page.locator('[data-facet="status"] button[data-value="dormant"]')).toHaveAttribute(
    'aria-pressed',
    'true'
  );
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });
  test('the search page still lists every thing', async ({ page }) => {
    await page.goto('/search/');
    await expect(page.locator('.thing-row:visible')).toHaveCount(things.length);
    await expect(page.locator('[data-search-status]')).toContainText('The things Jamie has built are listed below.');
    await expect(page.getByRole('searchbox')).toBeHidden();
    await expect(page.locator('[data-search-facets]')).toBeHidden();
  });
  test('the new pages read in full, with no controls that need a script', async ({ page }) => {
    await page.goto('/things/');
    await expect(page.locator('.thing-line:visible')).toHaveCount(things.length);
    await expect(page.locator('.filters')).toBeHidden();
    await expect(page.locator('.topics-list dt:visible')).toHaveCount(topics.length);
    await page.goto('/years/2026/');
    await expect(page.locator('#ledger .post-row:visible')).toHaveCount(
      posts.filter((event) => event.date.startsWith('2026')).length
    );
    await expect(page.locator('.shelf-arrow:visible')).toHaveCount(0);
    await expect(page.locator('#started .shelf-card').first()).toBeVisible();
  });
});

test('the front page has shelves, each reached from a jump', async ({ page }) => {
  await page.goto('/');
  const jumps = await page.locator('.jumps a').evaluateAll((links) => links.map((link) => link.getAttribute('href')!));
  expect(jumps).toEqual(expect.arrayContaining(['#featured', '#words', '#stories', '#artifacts', '#lately']));
  for (const jump of jumps) await expect(page.locator(jump), jump).toHaveCount(1);
  await expect(page.locator('.session-band h2 a')).toHaveAttribute('href', /^\/interviews\/session-\d+\/$/);
  // Every line in his words leads to the question that said it.
  const lines = page.locator('#words .word-card');
  expect(await lines.count()).toBeGreaterThanOrEqual(6);
  for (const href of await lines
    .locator('blockquote a')
    .evaluateAll((links) => links.map((l) => l.getAttribute('href')!)))
    expect(href).toMatch(/^\/interviews\/session-\d+\/#q\d+$/);
  expect(await fitsViewport(page)).toBe(true);
});

test('a thing page has contents, and every entry leads to a section', async ({ page }, testInfo) => {
  await page.goto('/things/changelog/');
  const rail = testInfo.project.name === 'phone' ? page.locator('.toc-fold') : page.locator('.toc');
  if (testInfo.project.name === 'phone') {
    await expect(page.locator('.toc')).toBeHidden();
    await rail.locator('summary').click();
  }
  const targets = await rail
    .locator('a[href^="#"]')
    .evaluateAll((links) => links.map((link) => link.getAttribute('href')!));
  expect(targets).toEqual(expect.arrayContaining(['#record', '#artifacts']));
  for (const target of targets) await expect(page.locator(target), target).toHaveCount(1);
  expect(await fitsViewport(page)).toBe(true);
});

test('a line of his opens the pages that have one, and leads to its question', async ({ page }) => {
  await page.goto('/things/road-sign-math/');
  await expect(page.locator('.thing-words .pull a')).toHaveAttribute('href', /^\/interviews\/session-\d+\/#q9$/);
  await page.goto('/things/changelog/');
  await expect(page.locator('.thing-words')).toHaveCount(0);
});

test('a large set of artifacts has a page of its own, and the shelves still hold every piece', async ({ page }) => {
  // A thing with twenty or more artifacts, all of them still on its shelves (no post holds one), and a bundle long
  // enough to link to the page of them all. Chosen from the record, as in the bundles test above.
  const large = things.find(
    (thing) =>
      (thing.artifacts?.length ?? 0) >= 20 &&
      thing.artifacts!.every((artifact) => !artifact.post) &&
      (thing.bundles ?? []).some(
        (bundle) => thing.artifacts!.filter((artifact) => artifact.bundle === bundle.id).length > 3
      )
  )!;
  const artifacts = large.artifacts!;
  const path = new URL(large.page).pathname;
  await page.goto(path);
  await expect(page.locator('.artifacts .shelf-track .artifact')).toHaveCount(artifacts.length);
  await page.locator('.artifacts .artifact-bundle .more').first().click();
  await expect(page).toHaveURL(new RegExp(`${path}all-artifacts/#`));
  await expect(page.locator('.thing-artifacts .artifact')).toHaveCount(artifacts.length);
  expect(await fitsViewport(page)).toBe(true);
  await page.goto(`${path}all-artifacts/`);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Artifacts');
  await expect(page.locator(`.crumbs a[href="${path}"]`)).toBeVisible();
});

// Pages that show pictures, and the most image bytes each may load with every picture in it loaded (lazy ones too).
// The pictures are the build's smaller copies (collection/images.ts); a page over its budget is shipping originals.
const imagePages = [
  { path: '/', budget: 1_500_000 },
  { path: '/artifacts/', budget: 3_000_000 },
  { path: '/years/2026/', budget: 3_000_000 },
  ...posts
    .filter((post) => (post.artifacts?.length ?? 0) >= 4)
    .map((post) => ({ path: new URL(post.page).pathname, budget: 2_500_000 })),
  ...things
    .filter((thing) => thing.screenshot || thing.artifacts?.length)
    .flatMap((thing) => [
      { path: new URL(thing.page).pathname, budget: 2_500_000 },
      ...((thing.artifacts?.length ?? 0) >= 20
        ? [{ path: `${new URL(thing.page).pathname}all-artifacts/`, budget: 3_000_000 }]
        : [])
    ])
];
test('every page with pictures keeps its images within budget', async ({ context }) => {
  test.slow();
  // A fresh page for each address, so nothing comes from an earlier page's memory; the context keeps visits out of
  // analytics and never loads another host, as the page routes above do.
  await context.route('https://tinylytics.app/**', (route) =>
    route.fulfill({ contentType: 'text/javascript', body: '' })
  );
  await context.route(
    (url) => url.hostname !== '127.0.0.1' && url.hostname !== 'tinylytics.app',
    (route) => route.abort('blockedbyclient')
  );
  const over: string[] = [];
  for (const { path, budget } of imagePages) {
    const page = await context.newPage();
    const sizes: Promise<number>[] = [];
    page.on('requestfinished', (request) => {
      if (request.resourceType() === 'image') sizes.push(request.sizes().then((s) => s.responseBodySize));
    });
    await page.goto(path);
    // Every picture at once, lazy ones too, so the count is the whole page and not only the first screen.
    await page.evaluate(() => {
      for (const img of document.images) img.loading = 'eager';
    });
    await page.waitForLoadState('networkidle');
    await expect
      .poll(() => page.evaluate(() => [...document.images].every((img) => img.complete)), { timeout: 15_000 })
      .toBe(true);
    const bytes = (await Promise.all(sizes)).reduce((sum, n) => sum + n, 0);
    await page.close();
    if (bytes > budget) over.push(`${path}: ${(bytes / 1e6).toFixed(2)} MB of images, budget ${budget / 1e6} MB`);
  }
  expect(over).toEqual([]);
});

test('every picture offers smaller copies at its own shape, and its artifact link opens its page', async ({ page }) => {
  for (const path of ['/', '/artifacts/', '/things/changelog/', '/things/road-sign-math-2026/all-artifacts/']) {
    await page.goto(path);
    const pictures = page.locator('.artifact-image img, .artifact-figure img, .screenshot img, .feature-cover img');
    expect(await pictures.count(), path).toBeGreaterThan(0);
    for (const img of await pictures.all()) {
      const attrs = await img.evaluate((el: HTMLImageElement) => ({
        src: el.getAttribute('src')!,
        srcset: el.getAttribute('srcset') ?? '',
        sizes: el.getAttribute('sizes') ?? '',
        width: Number(el.getAttribute('width')),
        height: Number(el.getAttribute('height')),
        link: el.closest('a.artifact-image')?.getAttribute('href') ?? null
      }));
      expect(attrs.src, path).toMatch(/^\/assets\/img\/.+\.webp$/);
      expect(attrs.sizes, path).not.toBe('');
      expect(attrs.width * attrs.height, path).toBeGreaterThan(0);
      const widths = [...attrs.srcset.matchAll(/ (\d+)w/g)].map((m) => Number(m[1]));
      expect(widths.length, path).toBeGreaterThan(0);
      expect(Math.max(...widths), `${attrs.src}: never enlarged`).toBeLessThanOrEqual(attrs.width);
      if (attrs.link) expect(attrs.link, 'to its own page').toMatch(/^\/artifacts\/[a-z0-9-]+\/[^/]+\/$/);
    }
  }
});

test('every thing with a picture shares it: a JPEG no wider than 1200, its size and words in the head', async ({
  page,
  request
}) => {
  for (const thing of things) {
    const pictured =
      thing.screenshot || thing.artifacts?.some((a) => /\.(png|jpe?g|gif|webp)$/i.test(a.file) || a.preview);
    await page.goto(new URL(thing.page).pathname);
    const image = page.locator('meta[property="og:image"]');
    if (!pictured) {
      await expect(image, thing.id).toHaveCount(0);
      continue;
    }
    const url = (await image.getAttribute('content'))!;
    expect(url, thing.id).toMatch(/^https:\/\/thingelstad\.xyz\/assets\/img\/.+-share\.jpg$/);
    const response = await request.get(new URL(url).pathname);
    expect(response.headers()['content-type'], thing.id).toBe('image/jpeg');
    const size = imageSize(await response.body())!;
    expect(size.width, thing.id).toBeLessThanOrEqual(1200);
    await expect(page.locator('meta[property="og:image:width"]'), thing.id).toHaveAttribute('content', `${size.width}`);
    await expect(page.locator('meta[property="og:image:height"]'), thing.id).toHaveAttribute(
      'content',
      `${size.height}`
    );
    await expect(page.locator('meta[property="og:image:alt"]'), thing.id).not.toHaveAttribute('content', '');
    await expect(page.locator('meta[name="twitter:card"]'), thing.id).toHaveAttribute('content', 'summary_large_image');
  }
});

test('no picture is drawn softer than its source allows: the copy picked has the pixels its box shows', async ({
  page
}) => {
  test.slow();
  for (const path of [
    '/',
    '/artifacts/',
    '/things/thingy-model/',
    '/things/changelog/all-artifacts/',
    '/things/sync/',
    '/things/kubb-throwing-wood-web/',
    '/posts/kubb-throwing-wood-web-4-0-0/',
    '/artifacts/kubb-throwing-wood-web/the-hand.png/'
  ]) {
    await page.goto(path);
    await page.evaluate(() => {
      for (const img of document.images) img.loading = 'eager';
    });
    await page.waitForLoadState('networkidle');
    await expect
      .poll(() => page.evaluate(() => [...document.images].every((img) => img.complete)), { timeout: 15_000 })
      .toBe(true);
    const soft = await page.evaluate(() =>
      [...document.querySelectorAll<HTMLImageElement>('img[srcset]')].flatMap((img) => {
        const width = Number(img.getAttribute('width'));
        const height = Number(img.getAttribute('height'));
        const box = img.getBoundingClientRect();
        // How wide the picture is drawn, from how its frame fits it (object-fit), in device pixels.
        const fit = getComputedStyle(img).objectFit;
        const scale =
          fit === 'cover'
            ? Math.max(box.width / width, box.height / height)
            : fit === 'contain'
              ? Math.min(box.width / width, box.height / height)
              : fit === 'scale-down'
                ? Math.min(1, box.width / width, box.height / height)
                : box.width / width;
        const needed = Math.min(width, width * scale * devicePixelRatio);
        const picked = Number(/-(\d+)\.webp$/.exec(img.currentSrc)?.[1] ?? width);
        return picked < needed * 0.97
          ? [`${img.currentSrc.split('/').pop()}: ${picked} for ${Math.round(needed)}`]
          : [];
      })
    );
    expect(soft, path).toEqual([]);
  }
});

test('a thing with a gadget is marked in the lists, filtered by Has, and gives the gadget a section of its own', async ({
  page
}) => {
  const errors = watchErrors(page);
  const withGadget = things.filter((thing) => thing.gadget);
  expect(withGadget.length).toBeGreaterThan(0);
  await page.goto('/things/?has=gadget');
  await expect(page.locator('[data-filter-status]')).toHaveText(`Showing ${withGadget.length} of ${things.length}`);
  for (const thing of withGadget) {
    const line = page.locator(`.thing-line:has(a[href="${thing.page.replace(/^https:\/\/[^/]+/, '')}"])`);
    await expect(line.locator('.gadget-mark')).toHaveText('Gadget');
  }
  await expect(page.locator('.thing-line:visible .gadget-mark')).toHaveCount(withGadget.length);
  expect(await fitsViewport(page)).toBe(true);
  const first = withGadget[0];
  await page.goto(new URL(first.page).pathname);
  const section = page.locator('section#gadget');
  await expect(section.getByRole('heading', { level: 2 })).toHaveAccessibleName(/^Gadget/);
  await expect(section).toContainText(first.gadget!.summary);
  await expect(section.locator('.gadget h3')).toHaveText(first.gadget!.title);
  await expect(page.locator('.toc a[href="#gadget"]')).toHaveCount(1);
  // The gadget shows once its script runs, and the line saying it needs one goes.
  await expect(section.locator('.gadget')).toBeVisible();
  await expect(section.locator('.gadget-needs-script')).toBeHidden();
  expect(errors).toEqual([]);
});

test('without a script, the gadget section still says what it does and that it needs one', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  const first = things.find((thing) => thing.gadget)!;
  await page.goto(new URL(first.page).pathname);
  await expect(page.locator('section#gadget')).toContainText(first.gadget!.summary);
  await expect(page.locator('section#gadget .gadget-needs-script')).toBeVisible();
  await expect(page.locator('section#gadget .gadget')).toBeHidden();
  await context.close();
});
