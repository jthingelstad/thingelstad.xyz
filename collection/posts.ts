// Posts and artifacts as their pages show them. A post is one moment with an address of its own, /posts/<id>/, and
// an artifact is one file with its own, /artifacts/<thing>/<file>/; the file itself stays at
// /things/<thing>/artifacts/<file>, where it has always been.
import { artifactKind, formatBytes, isImage } from './artifacts';
import { keepsOriginal, picture, shareImage, type ImageSource, type Picture, type ShareImage } from './images';
import type { Artifact, ArtifactFile, Post, PostArtifact } from './schema';
import { placedArtifact } from './validate';

const postPage = (id: string) => `/posts/${id}/`;
export type PostLink = { id: string; title: string; page: string; date: string };

// An artifact as a page shows it: where the file is published, what kind of file it is and how big, and the image
// that shows it, which is the file itself or its preview (null for a file with neither). Its anchor is its old
// address on its thing's page (#artifact-<file>), which still lands there; its page is its address now.
export type SiteArtifact = Artifact & {
  thing: string; // the thing whose folder holds it
  post: PostLink | null; // the post it belongs to; null when it is the thing's own
  anchor: string;
  page: string;
  src: string;
  path: string; // the file in this repository
  kind: string;
  bytes: number;
  size: string;
  image: { src: string; width: number; height: number; picture: Picture | null } | null; // picture: null for a GIF
};
export type MeasuredArtifact = SiteArtifact & { face: ShareImage | null }; // the share image it would make, if picked

const artifactPath = (id: string, file: string) => `/things/${id}/artifacts/${file}`;
export function siteArtifact(
  id: string,
  artifact: Artifact,
  files: Map<string, ArtifactFile> | undefined,
  post: PostLink | null = null
): MeasuredArtifact {
  const measured = (file: string) => {
    const found = files?.get(`${id}/${file}`);
    if (!found) throw new Error(`The artifact ${id}/${file} was not measured; load the registry with loadRegistry.`);
    return found;
  };
  const { bytes } = measured(artifact.file);
  const shown = isImage(artifact.file) ? artifact.file : artifact.preview;
  const image = shown ? measured(shown) : null;
  const source: ImageSource | null =
    shown && image
      ? { path: `content/artifacts/${id}/${shown}`, sha256: image.sha256!, width: image.width!, height: image.height! }
      : null;
  return {
    ...artifact,
    thing: id,
    post,
    anchor: `artifact-${artifact.file}`,
    page: `/artifacts/${id}/${artifact.file}/`,
    src: artifactPath(id, artifact.file),
    path: `content/artifacts/${id}/${artifact.file}`,
    kind: artifactKind(artifact.file),
    bytes,
    size: formatBytes(bytes),
    image:
      shown && source
        ? {
            src: artifactPath(id, shown),
            width: source.width,
            height: source.height,
            picture: keepsOriginal(shown) ? null : picture(source)
          }
        : null,
    face: source ? shareImage(source, artifact.title) : null
  };
}

// A post's body in the order it reads: runs of Markdown, and the artifacts placed between them. Pictures on
// neighbouring lines stand side by side. The artifacts the body does not place follow it, so none goes unseen.
type PostBlock = { kind: 'text'; text: string } | { kind: 'artifacts'; artifacts: SiteArtifact[] };
function postBlocks(body: string, artifacts: SiteArtifact[]): PostBlock[] {
  const blocks: PostBlock[] = [];
  const left = new Set(artifacts);
  let text: string[] = [];
  let placed: SiteArtifact[] = [];
  const flushText = () => {
    const words = text.join('\n').trim();
    if (words) blocks.push({ kind: 'text', text: words });
    text = [];
  };
  const flushPlaced = () => {
    if (placed.length) blocks.push({ kind: 'artifacts', artifacts: placed });
    placed = [];
  };
  for (const line of body.split('\n')) {
    const name = placedArtifact.exec(line.trim())?.[1];
    const artifact = name && artifacts.find((a) => a.file === name);
    if (artifact) {
      flushText();
      placed.push(artifact);
      left.delete(artifact);
    } else {
      flushPlaced();
      text.push(line);
    }
  }
  flushText();
  flushPlaced();
  if (left.size) blocks.push({ kind: 'artifacts', artifacts: [...left] });
  return blocks;
}

// What a source is, in a few words, for the link to it.
export function sourceLabel(source: string) {
  const { hostname, pathname } = new URL(source);
  if (hostname !== 'github.com') return hostname.replace(/^www\.(?!thingelstad\.com$)/, '');
  const [owner, repository, kind, ...rest] = pathname.split('/').filter(Boolean);
  const name = decodeURIComponent(rest.at(-1) ?? '');
  const what =
    kind === 'pull' && rest[0]
      ? `Pull request ${rest[0]}`
      : kind === 'issues' && rest[0]
        ? `Issue ${rest[0]}`
        : kind === 'commit' && rest[0]
          ? `Commit ${rest[0].slice(0, 7)}`
          : kind === 'releases' && rest[0] === 'tag'
            ? `Release ${name}`
            : (kind === 'blob' || kind === 'tree') && rest.length > 1
              ? name
              : repository
                ? `${owner}/${repository}`
                : owner;
  return `${what}, on GitHub`;
}

// A thing as a post names it: enough for a label and a link, so a post never holds the whole thing.
export type PostThing = {
  id: string;
  title: string;
  page: string;
  sticker: { letters: string; hue: number; tilt: number };
};
export type SitePost = Omit<Post, 'things' | 'artifacts'> & {
  page: string;
  markdown: string;
  things: PostThing[];
  sourceLabel: string;
  artifacts: SiteArtifact[];
  blocks: PostBlock[];
  thumbnail: SiteArtifact | null; // what a list shows beside it: its first picture, or else its first file
  captured: string | null; // the one day its artifacts were made, when they share one
  face: ShareImage | null; // what a share of its page shows
  neighbors: { thing: PostThing; before: PostLink | null; after: PostLink | null }; // along the thing it is most about
};
export const postLink = ({ id, title, date }: Pick<Post, 'id' | 'title' | 'date'>): PostLink => ({
  id,
  title,
  page: postPage(id),
  date
});
// `posts` is newest first, as the registry has them.
export function buildPosts(
  posts: Post[],
  things: Map<string, PostThing>,
  files: Map<string, ArtifactFile> | undefined
): SitePost[] {
  return posts.map((post) => {
    const measured = post.artifacts.map(({ thing, ...artifact }: PostArtifact) =>
      siteArtifact(thing, artifact, files, postLink(post))
    );
    const artifacts: SiteArtifact[] = measured.map(({ face: _face, ...artifact }) => artifact);
    const days = new Set(artifacts.map((artifact) => artifact.date));
    const line = posts.filter((other) => other.things.includes(post.things[0]));
    const at = line.indexOf(post);
    const link = (other: Post | undefined) => (other ? postLink(other) : null);
    return {
      ...post,
      page: postPage(post.id),
      markdown: `/posts/${post.id}.md`,
      things: post.things.map((id) => things.get(id)!),
      sourceLabel: sourceLabel(post.source),
      artifacts,
      blocks: postBlocks(post.body, artifacts),
      thumbnail: artifacts.find((artifact) => artifact.image) ?? artifacts[0] ?? null,
      captured: days.size === 1 ? ([...days][0] ?? null) : null,
      face: measured.find((artifact) => artifact.face)?.face ?? null,
      neighbors: { thing: things.get(post.things[0])!, before: link(line[at + 1]), after: link(line[at - 1]) }
    };
  });
}

// Posts under headings, for a list that runs back in time: by month in the first year it reaches, and by year before
// that, where a project rarely has more than a few. `slug` is the heading's anchor: december, or 2019.
export type PostGroup = { label: string; slug: string; posts: SitePost[] };
const monthName = (date: string) =>
  new Intl.DateTimeFormat('en-US', { timeZone: 'UTC', month: 'long' }).format(new Date(`${date.slice(0, 7)}-15`));
export function groupPosts(posts: SitePost[], newest = posts[0]?.date): PostGroup[] {
  const groups: PostGroup[] = [];
  for (const post of posts) {
    const months = post.date.length > 4 && post.date.slice(0, 4) === newest?.slice(0, 4);
    const label = months ? monthName(post.date) : post.date.slice(0, 4);
    const last = groups.at(-1);
    if (last?.label === label) last.posts.push(post);
    else groups.push({ label, slug: label.toLowerCase(), posts: [post] });
  }
  return groups;
}
