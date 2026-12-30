// The model as feeds: the posts (RSS and JSON Feed) and the daily activity feed.
import { activitySummary, type ActivityDay } from './activity';
import { escapeHtml } from './html';
import { markdown } from './markdown';
import type { SiteArtifact } from './posts';
import { formatDate, toInstant, type SiteModel } from './site';
import { weekPage } from './years';

function rfc822(instant: string) {
  return new Date(instant).toUTCString();
}

// The posts as a feed, newest first, each one whole: its summary, its body with its pictures, the things it is about
// and its source (Jamie, 2026-12-30: "full posts in the feed"). An item's id is the post's id, which never changes.
type FeedItem = {
  id: string;
  url: string;
  title: string;
  summary: string;
  html: string;
  image: string | null;
  instant: string;
  things: { title: string }[];
  source: string;
};
function feedItems(model: SiteModel, posts = model.posts): FeedItem[] {
  const picture = (artifact: SiteArtifact) =>
    artifact.image ? `${model.url}${artifact.image.picture?.src ?? artifact.image.src}` : null;
  const figure = (artifact: SiteArtifact) => {
    const page = `${model.url}${artifact.page}`;
    const shown = picture(artifact);
    const image = shown ? `<a href="${page}"><img src="${shown}" alt="${escapeHtml(artifact.title)}"/></a>` : '';
    const caption = artifact.caption ? ` ${escapeHtml(artifact.caption)}` : '';
    return `<figure>${image}<figcaption><a href="${page}">${escapeHtml(artifact.title)}</a>${caption}</figcaption></figure>`;
  };
  return posts.map((post) => {
    const links = post.things.map((t) => `<a href="${model.url}${t.page}">${escapeHtml(t.title)}</a>`).join(', ');
    const body = post.blocks
      .map((block) =>
        block.kind === 'text'
          ? // A link inside the site is absolute in a reader.
            markdown.render(block.text).trim().replaceAll('href="/', `href="${model.url}/`)
          : block.artifacts.map(figure).join('')
      )
      .join('');
    const pictured = post.artifacts.find((artifact) => artifact.image);
    return {
      id: post.id,
      url: `${model.url}${post.page}`,
      title: post.title,
      summary: post.summary,
      html: `<p>${escapeHtml(post.summary)}</p>${body}<p>${formatDate(post.date)} · ${post.kind} · ${links}</p><p>Source: <a href="${escapeHtml(post.source)}">${escapeHtml(post.sourceLabel)}</a></p>`,
      image: pictured ? picture(pictured) : null,
      instant: toInstant(post.date),
      things: post.things,
      source: post.source
    };
  });
}
export function jsonFeed(model: SiteModel) {
  return {
    version: 'https://jsonfeed.org/version/1.1',
    title: `${model.title} Posts`,
    home_page_url: `${model.url}/`,
    feed_url: `${model.url}/feed.json`,
    description: 'What changed in the things Jamie Thingelstad has built, newest first, each with its source.',
    authors: [{ name: 'Jamie Thingelstad', url: 'https://www.thingelstad.com/' }],
    items: feedItems(model).map((item) => ({
      id: item.id,
      url: item.url,
      external_url: item.source,
      title: item.title,
      content_html: item.html,
      summary: item.summary,
      ...(item.image ? { image: item.image } : {}),
      date_published: item.instant,
      tags: item.things.map((thing) => thing.title)
    }))
  };
}
// RSS carries the newest posts, enough for a reader to catch up; feed.json and the year pages carry them all.
export const rssItems = 30;
export function rssFeed(model: SiteModel) {
  const items = feedItems(model, model.posts.slice(0, rssItems));
  const newest = items[0]?.instant ?? model.generated;
  const entries = items
    .map(
      (item) => `    <item>
      <title>${escapeHtml(item.title)}</title>
      <link>${item.url}</link>
      <guid isPermaLink="false">${escapeHtml(item.id)}</guid>
      <pubDate>${rfc822(item.instant)}</pubDate>
      <description>${escapeHtml(item.html)}</description>
${item.things.map((thing) => `      <category>${escapeHtml(thing.title)}</category>`).join('\n')}
    </item>`
    )
    .join('\n');
  return `<?xml version="1.0" encoding="utf-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeHtml(model.title)} Posts</title>
    <link>${model.url}/</link>
    <atom:link href="${model.url}/feed.xml" rel="self" type="application/rss+xml"/>
    <description>What changed in the things Jamie Thingelstad has built, newest first, each with its source.</description>
    <language>en-us</language>
    <lastBuildDate>${rfc822(newest)}</lastBuildDate>
${entries}
  </channel>
</rss>
`;
}

// The activity feed: one item a day, for the newest complete days with something in them. It is kept apart
// from the posts' feed, which stays quiet: this one is evidence, collected every day.
const activityFeedPath = '/activity.xml';
function activityItem(model: SiteModel, day: ActivityDay) {
  const names = day.things.map((t) => t.title);
  const title = `${formatDate(day.day)}: ${
    names.length <= 3
      ? names.join(', ').replace(/, ([^,]*)$/, ' and $1')
      : `${names.slice(0, 3).join(', ')} and ${names.length - 3} more`
  }`;
  const link = (url: string) => (url.startsWith('/') ? `${model.url}${url}` : url);
  const things = day.things
    .map((thing) => {
      const lines = [...thing.headlines, ...thing.published]
        .map((line) => `<li><a href="${escapeHtml(link(line.url))}">${escapeHtml(line.text)}</a></li>`)
        .join('');
      const more =
        thing.more > 0
          ? `<p>${thing.moreUrl ? `<a href="${escapeHtml(thing.moreUrl)}">` : ''}And ${thing.more} more ${thing.more === 1 ? 'commit' : 'commits'}${thing.moreUrl ? ' on GitHub</a>' : ''}.</p>`
          : '';
      return `<li><p><a href="${model.url}${thing.page}">${escapeHtml(thing.title)}</a>: ${escapeHtml(activitySummary(thing))}.</p>${lines ? `<ul>${lines}</ul>` : ''}${more}</li>`;
    })
    .join('');
  return {
    title,
    url: `${model.url}${weekPage(day.week)}`,
    id: `activity-${day.day}`,
    instant: day.last,
    html: `<p>${escapeHtml(activitySummary(day))}.</p><ul>${things}</ul>`,
    things: day.things.map((t) => t.title)
  };
}
export function activityRss(model: SiteModel) {
  const items = model.activity.days.map((day) => activityItem(model, day));
  const newest = items[0]?.instant ?? model.generated;
  const entries = items
    .map(
      (item) => `    <item>
      <title>${escapeHtml(item.title)}</title>
      <link>${item.url}</link>
      <guid isPermaLink="false">${item.id}</guid>
      <pubDate>${rfc822(item.instant)}</pubDate>
      <description>${escapeHtml(item.html)}</description>
${item.things.map((thing) => `      <category>${escapeHtml(thing)}</category>`).join('\n')}
    </item>`
    )
    .join('\n');
  return `<?xml version="1.0" encoding="utf-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeHtml(model.title)} Activity</title>
    <link>${model.url}/years/</link>
    <atom:link href="${model.url}${activityFeedPath}" rel="self" type="application/rss+xml"/>
    <description>What landed in what Jamie Thingelstad has built, one item a day: commits to each thing’s public repositories, with who made them, and what its feeds published.</description>
    <language>en-us</language>
    <lastBuildDate>${rfc822(newest)}</lastBuildDate>
${entries}
  </channel>
</rss>
`;
}
