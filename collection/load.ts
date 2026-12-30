import { createHash } from 'node:crypto';
import { existsSync } from 'node:fs';
import { readFile, readdir, stat } from 'node:fs/promises';
import { basename, join } from 'node:path';
import { parse } from 'yaml';
import { artifactMaxBytes, imageSize, isImage } from './artifacts';
import type { ArtifactFile, Post, Registry, Thing } from './schema';
import { checkReferences, ContentError, featuredEntry, interview, post, storyline, thing, topic } from './validate';

const contentRoot = 'content';

// Front matter is the YAML between the first two `---` lines; the body is Markdown.
export function splitFrontmatter(text: string, where: string): { frontmatter: unknown; body: string } {
  const match = /^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)([\s\S]*)$/.exec(text);
  if (!match) throw new ContentError(where, 'Expected YAML front matter between --- lines.');
  return { frontmatter: parse(match[1]) ?? {}, body: match[2] };
}
export async function loadRegistry(root = contentRoot): Promise<Registry> {
  const thingsDirectory = join(root, 'things');
  const thingFiles = (await readdir(thingsDirectory)).filter((name) => name.endsWith('.md')).sort();
  const things = await Promise.all(
    thingFiles.map(async (name) => {
      const where = `things/${name}`;
      const { frontmatter, body } = splitFrontmatter(await readFile(join(thingsDirectory, name), 'utf8'), where);
      return thing(basename(name, '.md'), frontmatter, body, where);
    })
  );
  const topicsRaw = parse(await readFile(join(root, 'topics.yaml'), 'utf8'));
  if (!Array.isArray(topicsRaw)) throw new ContentError('topics.yaml', 'Expected a list of topics.');
  const topics = topicsRaw.map((item, index) => topic(item, `topics.yaml[${index}]`));
  const featuredRaw = parse(await readFile(join(root, 'featured.yaml'), 'utf8')) ?? [];
  if (!Array.isArray(featuredRaw)) throw new ContentError('featured.yaml', 'Expected a list of things.');
  const featured = featuredRaw.map((item, index) => featuredEntry(item, `featured.yaml[${index}]`));
  const storiesDirectory = join(root, 'stories');
  const storyFiles = existsSync(storiesDirectory)
    ? (await readdir(storiesDirectory)).filter((name) => name.endsWith('.md')).sort()
    : [];
  const stories = await Promise.all(
    storyFiles.map(async (name) => {
      const where = `stories/${name}`;
      const { frontmatter, body } = splitFrontmatter(await readFile(join(storiesDirectory, name), 'utf8'), where);
      return storyline(basename(name, '.md'), frontmatter, body, where);
    })
  );
  const interviewsDirectory = join(root, 'interviews');
  const interviewFiles = existsSync(interviewsDirectory)
    ? (await readdir(interviewsDirectory)).filter((name) => name.endsWith('.md')).sort()
    : [];
  const interviews = await Promise.all(
    interviewFiles.map(async (name) => {
      const where = `interviews/${name}`;
      const { frontmatter, body } = splitFrontmatter(await readFile(join(interviewsDirectory, name), 'utf8'), where);
      return interview(basename(name, '.md'), frontmatter, body, where);
    })
  );
  const postsDirectory = join(root, 'posts');
  const postYears = (await readdir(postsDirectory)).filter((name) => /^\d{4}$/.test(name)).sort();
  const posts = (
    await Promise.all(
      postYears.map(async (year) => {
        const names = (await readdir(join(postsDirectory, year))).filter((name) => name.endsWith('.md')).sort();
        return Promise.all(
          names.map(async (name) => {
            const where = `posts/${year}/${name}`;
            const { frontmatter, body } = splitFrontmatter(
              await readFile(join(postsDirectory, year, name), 'utf8'),
              where
            );
            const item = post(basename(name, '.md'), frontmatter, body, where);
            if (!item.date.startsWith(year))
              throw new ContentError(where, `This post belongs in posts/${item.date.slice(0, 4)}/.`);
            return item;
          })
        );
      })
    )
  )
    .flat()
    .sort((a, b) => b.date.localeCompare(a.date) || a.id.localeCompare(b.id));
  return {
    ...checkReferences({ things, topics, posts, featured, stories, interviews }),
    artifactFiles: await measureArtifacts(root, things, posts)
  };
}

// content/artifacts/ holds one folder per thing with artifacts, and each folder holds exactly the files that the
// thing's record and the posts name, each named once: an unlisted file would be published without a word about it,
// and a listed one that is missing would be a broken link. Files whose names start with a dot (.DS_Store) are the Finder's, not
// artifacts, and are neither checked nor published.
export async function measureArtifacts(
  root: string,
  things: Pick<Thing, 'id' | 'artifacts'>[],
  posts: Pick<Post, 'id' | 'artifacts'>[] = []
): Promise<Map<string, ArtifactFile>> {
  const directory = join(root, 'artifacts');
  // Each folder's files, and the record that lists each one.
  const listing = new Map<string, Map<string, string>>();
  const list = (folder: string, artifact: { file: string; preview?: string }, owner: string) => {
    const files = listing.get(folder) ?? new Map<string, string>();
    for (const name of artifact.preview ? [artifact.file, artifact.preview] : [artifact.file]) {
      const taken = files.get(name);
      if (taken) throw new ContentError(owner, `${folder}/${name} is already listed by ${taken}.`);
      files.set(name, owner);
    }
    listing.set(folder, files);
  };
  for (const thing of things)
    for (const artifact of thing.artifacts ?? []) list(thing.id, artifact, `things/${thing.id}.md`);
  for (const post of posts)
    for (const artifact of post.artifacts) list(artifact.thing, artifact, `the post ${post.id}`);
  const folders = existsSync(directory) ? await readdir(directory, { withFileTypes: true }) : [];
  for (const folder of folders.filter((entry) => !entry.name.startsWith('.'))) {
    const where = `artifacts/${folder.name}`;
    if (!folder.isDirectory())
      throw new ContentError(where, 'Keep each thing’s artifacts in a folder named by its id.');
    if (!listing.has(folder.name)) throw new ContentError(where, 'No thing or post lists artifacts in this folder.');
  }
  const files = new Map<string, ArtifactFile>();
  for (const [id, owners] of listing) {
    const folder = join(directory, id);
    const where = `artifacts/${id}`;
    const named = [...owners.keys()];
    if (!existsSync(folder))
      throw new ContentError(where, `${owners.get(named[0])} lists artifacts, but the folder is missing.`);
    const present = (await readdir(folder, { withFileTypes: true })).filter((entry) => !entry.name.startsWith('.'));
    for (const entry of present)
      if (!named.includes(entry.name))
        throw new ContentError(`${where}/${entry.name}`, 'Not listed by its thing or by a post.');
    for (const name of named) {
      const entry = present.find((e) => e.name === name);
      if (!entry) throw new ContentError(`${where}/${name}`, 'Listed, but not in the folder.');
      if (!entry.isFile()) throw new ContentError(`${where}/${name}`, 'Expected a file, not a folder or a link.');
      const path = join(folder, name);
      const { size } = await stat(path);
      if (!size || size > artifactMaxBytes)
        throw new ContentError(`${where}/${name}`, `An artifact is between 1 byte and ${artifactMaxBytes / 1e6} MB.`);
      if (!isImage(name)) {
        files.set(`${id}/${name}`, { bytes: size });
        continue;
      }
      const bytes = await readFile(path);
      const dimensions = imageSize(bytes);
      if (!dimensions) throw new ContentError(`${where}/${name}`, 'Not an image this site can read.');
      const sha256 = createHash('sha256').update(bytes).digest('hex');
      files.set(`${id}/${name}`, { bytes: size, ...dimensions, sha256 });
    }
  }
  return files;
}
