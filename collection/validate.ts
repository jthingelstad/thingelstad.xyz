import { pinnedCapture } from './adapters/wayback';
import { isImage } from './artifacts';
import {
  eventKinds,
  statuses,
  type Artifact,
  type ArtifactBundle,
  type Connection,
  type Post,
  type PostArtifact,
  type Interview,
  type Registry,
  type Story,
  type Storyline,
  type Thing,
  type ThingSource,
  type Topic,
  type Validators,
  type Gadget
} from './schema';

// Validation is strict on purpose. The content tree is public, so paths, credentials, and
// private hosts are rejected here before anything is built or published.

export class ContentError extends Error {
  constructor(
    public readonly location: string,
    message: string
  ) {
    super(`${location}: ${message}`);
  }
}
type Record_ = Record<string, unknown>;
function record(value: unknown, keys: string[], where: string): Record_ {
  if (!value || typeof value !== 'object' || Array.isArray(value)) throw new ContentError(where, 'Expected a record.');
  const result = value as Record_;
  for (const key of Object.keys(result))
    if (!keys.includes(key)) throw new ContentError(where, `Unknown field: ${key}.`);
  return result;
}
function text(value: unknown, where: string, max = 4000): string {
  if (
    typeof value !== 'string' ||
    !value.trim() ||
    value.length > max ||
    /\/Users\//.test(value) ||
    [...value].some((c) => c.charCodeAt(0) < 9)
  )
    throw new ContentError(where, 'Expected public text.');
  return value;
}
function optionalText(value: unknown, where: string, max = 4000): string | undefined {
  return value === undefined ? undefined : text(value, where, max);
}
function identifier(value: unknown, where: string): string {
  const id = text(value, where, 100);
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id)) throw new ContentError(where, 'Use a lowercase, hyphenated ID.');
  return id;
}
function list(value: unknown, where: string, max = 500): unknown[] {
  if (value === undefined) return [];
  if (!Array.isArray(value) || value.length > max) throw new ContentError(where, 'Expected a list.');
  return value;
}
function texts(value: unknown, where: string, max = 50): string[] {
  return list(value, where, max).map((item, index) => text(item, `${where}[${index}]`, 2000));
}
function unique(values: string[], where: string) {
  const seen = new Set<string>();
  for (const value of values) {
    if (seen.has(value)) throw new ContentError(where, `Duplicate: ${value}.`);
    seen.add(value);
  }
}
function publicUrl(value: unknown, where: string): string {
  const url = text(value, where, 2000);
  let parsed: URL;
  try {
    parsed = new URL(url);
  } catch {
    throw new ContentError(where, 'Invalid URL.');
  }
  if (
    parsed.protocol !== 'https:' ||
    parsed.username ||
    parsed.password ||
    /^(localhost|127\.|0\.|10\.|192\.168\.|169\.254\.|\[)/i.test(parsed.hostname) ||
    /\.(local|localhost|internal|test|ts\.net)$/.test(parsed.hostname) ||
    !parsed.hostname.includes('.')
  )
    throw new ContentError(where, 'Use a public HTTPS URL without credentials.');
  return url;
}
export function repositoryName(value: unknown, where: string): string {
  const name = text(value, where, 200);
  if (!/^[a-zA-Z0-9][a-zA-Z0-9-]*\/[a-zA-Z0-9][a-zA-Z0-9._-]*$/.test(name) || name.endsWith('.git'))
    throw new ContentError(where, 'Use owner/repository for GitHub.');
  return name;
}
export function repositoryPath(value: unknown, where: string): string {
  const path = text(value, where, 250);
  if (
    path.includes('\\') ||
    path.split('/').some((part) => !part || part === '.' || part === '..') ||
    /[?#]/.test(path)
  )
    throw new ContentError(where, 'Use a relative repository directory.');
  return path;
}
export function preciseDate(value: unknown, where: string): string {
  // YAML parses bare 2017 as a number and 2017-02-13 as a timestamp; both are accepted and normalised to text.
  const raw =
    typeof value === 'number' && Number.isInteger(value)
      ? String(value)
      : value instanceof Date
        ? value.toISOString().slice(0, 10)
        : value;
  const date = text(raw, where, 10);
  if (!/^\d{4}(-\d{2}){0,2}$/.test(date)) throw new ContentError(where, 'Use YYYY, YYYY-MM, or YYYY-MM-DD.');
  const padded = date.length === 4 ? `${date}-01-01` : date.length === 7 ? `${date}-01` : date;
  const parsed = new Date(`${padded}T12:00:00Z`);
  if (!Number.isFinite(parsed.valueOf()) || parsed.toISOString().slice(0, 10) !== padded)
    throw new ContentError(where, 'Invalid calendar date.');
  return date;
}

function source(value: unknown, where: string): ThingSource {
  const item = record(value, ['kind', 'repository', 'url', 'role', 'path', 'sitemap', 'feed', 'photograph'], where);
  const role = text(item.role, `${where}.role`, 100);
  if (item.kind === 'github') {
    if (
      item.url !== undefined ||
      item.sitemap !== undefined ||
      item.feed !== undefined ||
      item.photograph !== undefined
    )
      throw new ContentError(where, 'A GitHub source has only repository, role, and path.');
    const result: ThingSource = {
      kind: 'github',
      repository: repositoryName(item.repository, `${where}.repository`),
      role
    };
    if (item.path !== undefined) result.path = repositoryPath(item.path, `${where}.path`);
    return result;
  }
  if (item.kind === 'website') {
    if (item.repository !== undefined || item.path !== undefined)
      throw new ContentError(where, 'A website source has only url, role, sitemap, feed, and photograph.');
    const result: ThingSource = { kind: 'website', url: publicUrl(item.url, `${where}.url`), role };
    if (item.sitemap !== undefined) result.sitemap = publicUrl(item.sitemap, `${where}.sitemap`);
    if (item.feed !== undefined) result.feed = publicUrl(item.feed, `${where}.feed`);
    if (item.photograph !== undefined) {
      // The picture is of the thing's own page as the Archive kept it, at the one capture someone looked at.
      if (item.photograph !== true || role !== 'archive' || !pinnedCapture(result.url))
        throw new ContentError(
          `${where}.photograph`,
          'Only `photograph: true`, on an archive source whose url is a Wayback link with a full 14-digit timestamp.'
        );
      result.photograph = true;
    }
    return result;
  }
  throw new ContentError(where, 'Source kind must be github or website.');
}
function connection(value: unknown, where: string): Connection {
  const item = record(value, ['to', 'label', 'detail', 'source', 'kind'], where);
  const result: Connection = {
    to: identifier(item.to, `${where}.to`),
    label: text(item.label, `${where}.label`, 160),
    detail: text(item.detail, `${where}.detail`),
    source: publicUrl(item.source, `${where}.source`)
  };
  if (item.kind !== undefined) {
    if (item.kind !== 'lineage') throw new ContentError(where, 'Connection kind must be lineage when present.');
    result.kind = 'lineage';
  }
  return result;
}
function story(value: unknown, where: string): Story {
  const item = record(
    value,
    ['color', 'introduction', 'engineering', 'stack', 'source', 'sourceLabel', 'related', 'questions', 'started'],
    where
  );
  const color = text(item.color, `${where}.color`, 7);
  if (!/^#[\da-f]{6}$/i.test(color)) throw new ContentError(where, 'Color must be a six-digit hex value.');
  const result: Story = {
    color,
    introduction: text(item.introduction, `${where}.introduction`, 1000),
    engineering: texts(item.engineering, `${where}.engineering`, 30),
    stack: texts(item.stack, `${where}.stack`, 30),
    related: list(item.related, `${where}.related`, 50).map((id, i) => identifier(id, `${where}.related[${i}]`)),
    questions: texts(item.questions, `${where}.questions`, 30)
  };
  if (item.source !== undefined) result.source = publicUrl(item.source, `${where}.source`);
  const sourceLabel = optionalText(item.sourceLabel, `${where}.sourceLabel`, 200);
  if (sourceLabel !== undefined) result.sourceLabel = sourceLabel;
  const started = optionalText(item.started, `${where}.started`, 200);
  if (started !== undefined) result.started = started;
  return result;
}

// An artifact's file name is its last path segment on the site, so it is a plain lowercase name with an
// extension: no folders, no spaces, nothing that needs escaping in a URL.
function artifactFile(value: unknown, where: string): string {
  const name = text(value, where, 100);
  if (!/^[a-z0-9][a-z0-9_-]*(?:\.[a-z0-9_-]+)*\.[a-z0-9]+$/.test(name))
    throw new ContentError(where, 'Use a lowercase file name with an extension, such as front-page.png.');
  return name;
}
function artifact(value: unknown, where: string): Artifact {
  const item = record(value, ['file', 'title', 'caption', 'date', 'source', 'preview', 'bundle'], where);
  const result: Artifact = {
    file: artifactFile(item.file, `${where}.file`),
    title: text(item.title, `${where}.title`, 160)
  };
  const caption = optionalText(item.caption, `${where}.caption`, 1000);
  if (caption !== undefined) result.caption = caption;
  if (item.date !== undefined) result.date = preciseDate(item.date, `${where}.date`);
  if (item.source !== undefined) result.source = publicUrl(item.source, `${where}.source`);
  if (item.preview !== undefined) {
    if (isImage(result.file))
      throw new ContentError(where, 'An image is shown as it is; only other files take a preview.');
    result.preview = artifactFile(item.preview, `${where}.preview`);
    if (!isImage(result.preview))
      throw new ContentError(`${where}.preview`, 'A preview is a PNG, JPEG, GIF, or WebP image.');
  }
  if (item.bundle !== undefined) result.bundle = identifier(item.bundle, `${where}.bundle`);
  return result;
}
function bundle(value: unknown, where: string): ArtifactBundle {
  const item = record(value, ['id', 'title', 'caption'], where);
  const result: ArtifactBundle = {
    id: identifier(item.id, `${where}.id`),
    title: text(item.title, `${where}.title`, 160)
  };
  const caption = optionalText(item.caption, `${where}.caption`, 1000);
  if (caption !== undefined) result.caption = caption;
  return result;
}

// A gadget's name (a few words, the heading of its section) and one sentence of what it does, for its page and lists.
function gadget(value: unknown, where: string): Gadget {
  const item = record(value, ['title', 'summary'], where);
  return { title: text(item.title, `${where}.title`, 60), summary: text(item.summary, `${where}.summary`, 300) };
}

// Validator indices on a proof-of-stake chain: public numbers, at most 100 (one request to the explorer).
function validators(value: unknown, where: string): Validators {
  const item = record(value, ['chain', 'indices'], where);
  if (item.chain !== 'gnosis') throw new ContentError(`${where}.chain`, 'The chain must be gnosis.');
  const indices = list(item.indices, `${where}.indices`, 100).map((index, i) => {
    if (typeof index !== 'number' || !Number.isSafeInteger(index) || index < 0)
      throw new ContentError(`${where}.indices[${i}]`, 'Expected a validator index.');
    return index;
  });
  if (!indices.length) throw new ContentError(`${where}.indices`, 'List at least one validator.');
  unique(indices.map(String), `${where}.indices`);
  return { chain: 'gnosis', indices };
}
const thingFields = [
  'pull',
  'title',
  'site_name',
  'summary',
  'tagline',
  'collection',
  'status',
  'url',
  'started',
  'ended',
  'topics',
  'sources',
  'connections',
  'story',
  'bundles',
  'artifacts',
  'face',
  'validators',
  'gadget'
];
export function thing(id: string, frontmatter: unknown, body: string, where: string): Thing {
  const item = record(frontmatter, thingFields, where);
  identifier(id, where);
  if (!statuses.includes(item.status as never))
    throw new ContentError(`${where}.status`, `Status must be one of ${statuses.join(', ')}.`);
  const result: Thing = {
    id,
    ...(item.pull === undefined ? {} : { pull: pullLine(item.pull, `${where}.pull`) }),
    title: text(item.title, `${where}.title`, 160),
    ...(item.site_name === undefined ? {} : { site_name: text(item.site_name, `${where}.site_name`, 60) }),
    summary: text(item.summary, `${where}.summary`, 1000),
    ...(item.tagline === undefined ? {} : { tagline: text(item.tagline, `${where}.tagline`, 100) }),
    collection: text(item.collection, `${where}.collection`, 100),
    status: item.status as Thing['status'],
    url: item.url === undefined || item.url === null ? null : publicUrl(item.url, `${where}.url`),
    topics: list(item.topics, `${where}.topics`, 50).map((t, i) => identifier(t, `${where}.topics[${i}]`)),
    sources: list(item.sources, `${where}.sources`, 50).map((s, i) => source(s, `${where}.sources[${i}]`)),
    connections: list(item.connections, `${where}.connections`, 100).map((c, i) =>
      connection(c, `${where}.connections[${i}]`)
    ),
    body: body.trim()
  };
  // A live thing (active, with a website of its own) is a line on /all/, its name over its tagline, so it has one.
  if (result.status === 'active' && result.sources.some((s) => s.role === 'website') && !result.tagline)
    throw new ContentError(
      `${where}.tagline`,
      'A live thing (active, with a website of its own) needs a tagline for /all/.'
    );
  if (item.started !== undefined) result.started = preciseDate(item.started, `${where}.started`);
  if (item.ended !== undefined) result.ended = preciseDate(item.ended, `${where}.ended`);
  if (result.started && result.ended && result.ended < result.started)
    throw new ContentError(where, 'A thing cannot end before it started.');
  if (item.story !== undefined) result.story = story(item.story, `${where}.story`);
  const artifacts = list(item.artifacts, `${where}.artifacts`, 200).map((a, i) =>
    artifact(a, `${where}.artifacts[${i}]`)
  );
  if (artifacts.length) result.artifacts = artifacts;
  unique(
    artifacts.flatMap((a) => (a.preview ? [a.file, a.preview] : [a.file])),
    `${where}.artifacts`
  );
  // Bundles are all or nothing: once a thing names one, every artifact is in one, and none is empty.
  const bundles = list(item.bundles, `${where}.bundles`, 30).map((b, i) => bundle(b, `${where}.bundles[${i}]`));
  unique(
    bundles.map((b) => b.id),
    `${where}.bundles`
  );
  if (bundles.length) {
    result.bundles = bundles;
    const ids = new Set(bundles.map((b) => b.id));
    artifacts.forEach((a, i) => {
      if (a.bundle === undefined)
        throw new ContentError(`${where}.artifacts[${i}]`, 'This thing has bundles, so every artifact names one.');
      if (!ids.has(a.bundle))
        throw new ContentError(`${where}.artifacts[${i}].bundle`, `No bundle has the id ${a.bundle}.`);
    });
    bundles.forEach((b, i) => {
      if (!artifacts.some((a) => a.bundle === b.id))
        throw new ContentError(`${where}.bundles[${i}]`, `No artifact is in the bundle ${b.id}.`);
    });
  } else {
    const named = artifacts.findIndex((a) => a.bundle !== undefined);
    if (named >= 0) throw new ContentError(`${where}.artifacts[${named}].bundle`, 'This thing has no bundles to name.');
  }
  if (item.face !== undefined) result.face = artifactFile(item.face, `${where}.face`);
  if (item.validators !== undefined) result.validators = validators(item.validators, `${where}.validators`);
  if (item.gadget !== undefined) result.gadget = gadget(item.gadget, `${where}.gadget`);
  if (result.story && !result.body) throw new ContentError(where, 'A story needs a body: the idea behind the thing.');
  if (result.body.length > 20000) throw new ContentError(where, 'The body is too long.');
  if (/\/Users\//.test(result.body) || [...result.body].some((c) => c.charCodeAt(0) < 9))
    throw new ContentError(where, 'The body contains a local path or control characters.');
  unique(result.topics, `${where}.topics`);
  unique(
    result.sources.map((s) =>
      s.kind === 'github' ? `github:${s.repository.toLowerCase()}:${s.path ?? ''}` : `web:${s.url}`
    ),
    `${where}.sources`
  );
  unique(
    result.connections.map((c) => c.to),
    `${where}.connections`
  );
  for (const edge of result.connections)
    if (edge.to === id) throw new ContentError(`${where}.connections`, 'A connection needs two different things.');
  return result;
}
export function topic(value: unknown, where: string): Topic {
  const item = record(value, ['id', 'title', 'description'], where);
  return {
    id: identifier(item.id, `${where}.id`),
    title: text(item.title, `${where}.title`, 200),
    description: text(item.description, `${where}.description`)
  };
}
// A story's front matter is title, summary, the things it tells in order (at least two), and when it began
// and ended, as far as the record says; its body is the story. Everything else about it comes from its things.
export function storyline(id: string, frontmatter: unknown, body: string, where: string): Storyline {
  const item = record(frontmatter, ['title', 'summary', 'things', 'started', 'ended'], where);
  const things = list(item.things, `${where}.things`, 50).map((t, i) => identifier(t, `${where}.things[${i}]`));
  if (things.length < 2) throw new ContentError(`${where}.things`, 'A story runs through at least two things.');
  unique(things, `${where}.things`);
  const result: Storyline = {
    id: identifier(id, where),
    title: text(item.title, `${where}.title`, 200),
    summary: text(item.summary, `${where}.summary`, 1000),
    things,
    body: text(body, `${where}.body`, 30000)
  };
  if (item.started !== undefined) result.started = preciseDate(item.started, `${where}.started`);
  if (item.ended !== undefined) result.ended = preciseDate(item.ended, `${where}.ended`);
  return result;
}
// An interview session's file is session-N.md. Its front matter is title, Thingy's central point, the line of Jamie's
// that /interviews/ pulls out (its question number and words; tests/quotes.test.ts holds the words to the transcript), when it was
// recorded (started and ended), notes on the transcript, and every question, by its number, a short title and the
// things it is about (none is fine). The body is the transcript, with one `### N. ` heading per question; the
// headings and the front matter name the same questions, and no number is used twice.
function pullLine(value: unknown, at: string) {
  const entry = record(value, ['n', 'words'], at);
  if (typeof entry.n !== 'number' || !Number.isInteger(entry.n) || entry.n < 1)
    throw new ContentError(`${at}.n`, 'Use the question number.');
  return { n: entry.n, words: text(entry.words, `${at}.words`, 200) };
}

export function interview(id: string, frontmatter: unknown, body: string, where: string): Interview {
  const item = record(frontmatter, ['title', 'point', 'pull', 'also', 'started', 'ended', 'notes', 'questions'], where);
  const session = id.match(/^session-([1-9]\d*)$/);
  if (!session) throw new ContentError(where, 'An interview session is a file named session-N.md.');
  const transcript = text(body, `${where}.body`, 200000);
  const numbers = [...transcript.matchAll(/^### (\d+)\. /gm)].map((match) => match[1]);
  if (!numbers.length) throw new ContentError(`${where}.body`, 'An interview has at least one "### N. " question.');
  unique(numbers, `${where}.body`);
  const questions = list(item.questions, `${where}.questions`, 200).map((entry, index) => {
    const at = `${where}.questions[${index}]`;
    const question = record(entry, ['n', 'title', 'things'], at);
    if (typeof question.n !== 'number' || !Number.isInteger(question.n) || question.n < 1)
      throw new ContentError(`${at}.n`, 'Use the question number.');
    if (!numbers.includes(String(question.n)))
      throw new ContentError(`${at}.n`, `The body has no "### ${question.n}. " heading.`);
    const things = list(question.things, `${at}.things`, 50).map((t, i) => identifier(t, `${at}.things[${i}]`));
    unique(things, `${at}.things`);
    return { n: question.n, title: text(question.title, `${at}.title`, 200), things };
  });
  unique(
    questions.map((question) => String(question.n)),
    `${where}.questions`
  );
  for (const n of numbers)
    if (!questions.some((question) => String(question.n) === n))
      throw new ContentError(`${where}.questions`, `Question ${n} is in the body but not in the front matter.`);
  const line = (value: unknown, at: string) => {
    const entry = pullLine(value, at);
    if (!questions.some((question) => question.n === entry.n))
      throw new ContentError(`${at}.n`, 'A session pulls a line from one of its own questions.');
    return entry;
  };
  const result: Interview = {
    id: identifier(id, where),
    session: Number(session[1]),
    title: text(item.title, `${where}.title`, 200),
    point: text(item.point, `${where}.point`, 1000),
    pull: line(item.pull, `${where}.pull`),
    also:
      item.also === undefined ? [] : list(item.also, `${where}.also`, 20).map((v, i) => line(v, `${where}.also[${i}]`)),
    started: preciseDate(item.started, `${where}.started`),
    ended: preciseDate(item.ended, `${where}.ended`),
    notes: texts(item.notes, `${where}.notes`, 20),
    questions,
    body: transcript
  };
  if (result.ended < result.started) throw new ContentError(where, 'An interview cannot end before it started.');
  return result;
}
export function featuredEntry(value: unknown, where: string): string {
  const item = record(value, ['thing'], where);
  return identifier(item.thing, `${where}.thing`);
}
export const featuredMax = 6;
// A post's limits. The summary of a post with a body is the line under its title, and the body tells the moment, not
// the whole project (Jamie approved the numbers with the drawings, 2026-12-30). About 2,500 characters is the aim.
export const postLimits = { summaryWithBody: 200, body: 5000, artifacts: 8 };
// A paragraph of the body that is only pictures, one to a line, places the post's own artifacts there.
export const placedArtifact = /^!\[\]\(([^()\s]+)\)$/;
function postArtifact(value: unknown, where: string): PostArtifact {
  const item = record(value, ['file', 'title', 'caption', 'date', 'source', 'preview'], where);
  const [thing, file, ...rest] = text(item.file, `${where}.file`, 200).split('/');
  if (!file || rest.length)
    throw new ContentError(`${where}.file`, 'Name the file with its folder, such as thing-id/front-page.png.');
  return { ...artifact({ ...item, file }, where), thing: identifier(thing, `${where}.file`) };
}
export function post(id: string, frontmatter: unknown, body: string, where: string): Post {
  const item = record(
    frontmatter,
    ['date', 'kind', 'title', 'summary', 'source', 'things', 'artifacts', 'bundles'],
    where
  );
  if (!eventKinds.includes(item.kind as never))
    throw new ContentError(`${where}.kind`, `The kind must be one of ${eventKinds.join(', ')}.`);
  const things = list(item.things, `${where}.things`, 50).map((t, i) => identifier(t, `${where}.things[${i}]`));
  if (!things.length) throw new ContentError(where, 'A post needs at least one thing.');
  unique(things, `${where}.things`);
  const result: Post = {
    id: identifier(id, where),
    date: preciseDate(item.date, `${where}.date`),
    kind: item.kind as Post['kind'],
    title: text(item.title, `${where}.title`, 200),
    summary: text(item.summary, `${where}.summary`),
    source: publicUrl(item.source, `${where}.source`),
    things,
    artifacts: list(item.artifacts, `${where}.artifacts`).map((a, i) => postArtifact(a, `${where}.artifacts[${i}]`)),
    bundles: list(item.bundles, `${where}.bundles`).map((b, i) => {
      const at = `${where}.bundles[${i}]`;
      const [thing, bundle] = text(b, at, 200).split('/');
      return { thing: identifier(thing, at), id: identifier(bundle, at) };
    }),
    body: body.trim()
  };
  if (result.artifacts.length > postLimits.artifacts)
    throw new ContentError(`${where}.artifacts`, `A post shows at most ${postLimits.artifacts} artifacts.`);
  for (const { thing } of [...result.artifacts, ...result.bundles])
    if (!things.includes(thing)) throw new ContentError(where, `${thing} is not one of this post’s things.`);
  if (!result.body) return result;
  if (result.summary.length > postLimits.summaryWithBody)
    throw new ContentError(
      `${where}.summary`,
      `With a body, a summary is at most ${postLimits.summaryWithBody} characters; this one has ${result.summary.length}.`
    );
  if (result.body.length > postLimits.body)
    throw new ContentError(where, `The body is at most ${postLimits.body} characters.`);
  if (/\/Users\//.test(result.body) || [...result.body].some((c) => c.charCodeAt(0) < 9))
    throw new ContentError(where, 'The body contains a local path or control characters.');
  const placed: string[] = [];
  for (const line of result.body.split('\n')) {
    const name = placedArtifact.exec(line.trim())?.[1];
    if (name) placed.push(name);
    else if (/!\[/.test(line))
      throw new ContentError(
        where,
        'Place a picture on a line of its own, as ![](its-file.png); its title is its words.'
      );
  }
  unique(placed, `${where} (pictures in the body)`);
  for (const name of placed)
    if (!result.artifacts.some((a) => a.file === name))
      throw new ContentError(where, `The body places ${name}, which is not one of this post’s artifacts.`);
  unique(
    result.artifacts.map((a) => a.file),
    `${where}.artifacts`
  );
  return result;
}

// Cross-record checks once every file has been read.
export function checkReferences(registry: Registry) {
  const thingIds = new Set(registry.things.map((t) => t.id));
  const topicIds = new Set(registry.topics.map((t) => t.id));
  unique([...registry.things.map((t) => t.id)], 'things');
  unique([...registry.topics.map((t) => t.id)], 'topics');
  unique(
    registry.posts.map((p) => p.id),
    'posts'
  );
  const reference = (id: string, where: string) => {
    if (!thingIds.has(id)) throw new ContentError(where, `Unknown thing: ${id}.`);
  };
  for (const item of registry.things) {
    const where = `things/${item.id}`;
    for (const t of item.topics)
      if (!topicIds.has(t)) throw new ContentError(`${where}.topics`, `Unknown topic: ${t}.`);
    for (const edge of item.connections) reference(edge.to, `${where}.connections`);
    for (const related of item.story?.related ?? []) reference(related, `${where}.story.related`);
  }
  for (const item of registry.posts) for (const id of item.things) reference(id, `posts/${item.id}`);
  // A bundle is in one place: still on its thing, or in the post that took it over.
  unique(
    [
      ...registry.things.flatMap((t) => (t.bundles ?? []).map((b) => `${t.id}/${b.id}`)),
      ...registry.posts.flatMap((p) => p.bundles.map((b) => `${b.thing}/${b.id}`))
    ],
    'bundles'
  );
  // A face is one of the thing's artifacts, its own or a post's, and one a page can show: an image, or a file with a
  // preview.
  for (const item of registry.things) {
    if (item.face === undefined) continue;
    const where = `things/${item.id}.face`;
    const kept = [
      ...(item.artifacts ?? []),
      ...registry.posts.flatMap((p) => p.artifacts.filter((a) => a.thing === item.id))
    ].find((a) => a.file === item.face);
    if (!kept) throw new ContentError(where, `No artifact has the file ${item.face}.`);
    if (!isImage(kept.file) && !kept.preview)
      throw new ContentError(where, `${item.face} is not an image and has no preview to show.`);
  }
  unique(
    registry.stories.map((s) => s.id),
    'stories'
  );
  for (const story of registry.stories) for (const id of story.things) reference(id, `stories/${story.id}.things`);
  unique(
    registry.interviews.map((i) => i.id),
    'interviews'
  );
  for (const item of registry.interviews)
    for (const question of item.questions)
      for (const id of question.things) reference(id, `interviews/${item.id}.questions[${question.n}]`);
  // Sessions count up from 1, and question numbers run on from one session to the next, so an address never moves.
  let nextQuestion = 1;
  registry.interviews
    .toSorted((a, b) => a.session - b.session)
    .forEach((item, index) => {
      if (item.session !== index + 1)
        throw new ContentError(`interviews/${item.id}`, `Sessions count up from 1; expected session ${index + 1}.`);
      for (const { n } of item.questions.toSorted((a, b) => a.n - b.n)) {
        if (n !== nextQuestion)
          throw new ContentError(`interviews/${item.id}`, `Expected question ${nextQuestion}, found question ${n}.`);
        nextQuestion += 1;
      }
    });
  unique(registry.featured, 'featured.yaml');
  if (registry.featured.length > featuredMax)
    throw new ContentError('featured.yaml', `Feature at most ${featuredMax} things, so the shelf stays a choice.`);
  for (const id of registry.featured) {
    reference(id, 'featured.yaml');
    if (registry.things.find((t) => t.id === id)!.status !== 'active')
      throw new ContentError('featured.yaml', `Only active things are featured; ${id} is not.`);
  }
  return registry;
}
