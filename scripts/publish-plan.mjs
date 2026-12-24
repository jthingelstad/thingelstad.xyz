// How the built site is published to S3. Everything under assets/ is content-addressed and immutable, and so
// are the search index's own files under pagefind/, which Pagefind names by their content; everything else is
// revalidated on each request. Content-named files go up first, pages after the files they refer to, and the
// front page last, so a half-finished publish never shows a page whose stylesheet or index is missing.
import { readdirSync } from 'node:fs';
import { extname, join, relative, sep } from 'node:path';

export const contentTypes = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.md': 'text/markdown; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.jpg': 'image/jpeg',
  '.png': 'image/png', // Thingy's portrait (public/img/)
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  // The search index. Pagefind gzips these itself and reads them as bytes, so they are stored as they are.
  '.pagefind': 'application/octet-stream',
  '.pf_meta': 'application/octet-stream',
  '.pf_index': 'application/octet-stream',
  '.pf_fragment': 'application/octet-stream',
  '.pf_filter': 'application/octet-stream'
};
// The feeds go out as what they are, the types the <link rel="alternate"> in every page's head names: both XML
// feeds are RSS 2.0, and feed.json is JSON Feed 1.1. Every other .xml (the sitemap) and .json file keeps the
// plain type. CloudFront compresses rss+xml but not feed+json, which is not on its list, so feed.json goes out
// whole, as Linking Things' does.
const feedTypes = {
  'feed.xml': 'application/rss+xml; charset=utf-8',
  'activity.xml': 'application/rss+xml; charset=utf-8',
  'feed.json': 'application/feed+json; charset=utf-8'
};
export const immutable = 'public,max-age=31536000,immutable';
export const revalidate = 'no-cache';

// A thing's artifacts (/things/<id>/artifacts/<file>) can be any kind of file. Images, PDFs, ZIP archives and
// text (Markdown included, as plain text) are served as what they are; everything else, HTML and SVG included, is served as bytes to download, so
// an old project's page or script never runs as a page of this site.
const artifactTypes = {
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.webp': 'image/webp',
  '.pdf': 'application/pdf',
  '.zip': 'application/zip',
  '.txt': 'text/plain; charset=utf-8',
  '.md': 'text/plain; charset=utf-8'
};
const isArtifact = (key) => /^things\/[^/]+\/artifacts\/[^/]+$/.test(key);

export function contentTypeFor(key) {
  if (isArtifact(key)) return artifactTypes[extname(key).toLowerCase()] ?? 'application/octet-stream';
  if (Object.hasOwn(feedTypes, key)) return feedTypes[key];
  const type = contentTypes[extname(key)];
  if (!type) throw new Error(`No content type for ${key}`);
  return type;
}

// Pagefind's scripts, wasm and entry file keep their names, so they are revalidated like pages.
const contentNamed = (key) => key.startsWith('assets/') || /^pagefind\/.+\.pf_(meta|index|fragment|filter)$/.test(key);
export const cacheControlFor = (key) => (contentNamed(key) ? immutable : revalidate);

const rank = (key) => (contentNamed(key) ? 0 : key === 'index.html' ? 3 : key.endsWith('.html') ? 2 : 1);
// Keys of every file under `root`, as S3 keys (forward slashes), in publish order.
export function publishOrder(root) {
  const keys = readdirSync(root, { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isFile())
    .map((entry) => relative(root, join(entry.parentPath, entry.name)).split(sep).join('/'));
  return keys.sort((a, b) => rank(a) - rank(b) || a.localeCompare(b));
}
// Ordered keys split into the steps that must follow one another: content-named files, other files, pages, the
// front page. The files inside one step do not refer to each other, so they can go up together.
export function publishSteps(keys) {
  const steps = [];
  let last = -1;
  for (const key of keys) {
    if (rank(key) !== last) steps.push([]);
    last = rank(key);
    steps.at(-1).push(key);
  }
  return steps;
}
// The keys still to send. A content-named file never changes under its name, so one the bucket already holds at
// the same size is not sent again: the picture copies alone are hundreds of files, and a deploy that re-sent
// them all ran past its time limit (2026-11-10). `sizes` is each built file's size, `live` each content-named
// object's size in the bucket. Everything else is always sent.
// What the bucket holds that this build no longer writes: the page of a thing that left the registry, its
// Markdown twin, a page a redesign merged away. Content-named files are never in the list, since a tab that is
// still open may ask for the stylesheet or search index of the build before this one.
export function retired(liveKeys, keys) {
  const built = new Set(keys);
  return liveKeys.filter((key) => !built.has(key) && !contentNamed(key)).toSorted();
}
// A deploy removes at most this many files. More than that is a broken build or a redesign, and a person looks.
export const retiredLimit = 100;
export function unpublished(keys, sizes, live) {
  return keys.filter((key) => !(contentNamed(key) && live.has(key) && live.get(key) === sizes.get(key)));
}
