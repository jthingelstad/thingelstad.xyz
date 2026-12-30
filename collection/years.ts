// The Years pages: /years/ draws one row a year and /years/<year>/ opens it. A year page gathers what the old
// Timeline, History and Activity pages each held for that year: what started and ended, the posts, and
// the commits and publications behind them. Every number is printed, so the chart's rows are also its table.
import type { Activity } from './activity';
import { groupPosts, type PostGroup, type SitePost } from './posts';
import type { SiteThing, Timeline } from './site';

const yearPage = (year: number | string) => `/years/${year}/`;
// A week's address. A week belongs to the year it starts in. A post keeps its old address here too, #<id>.
export const weekPage = (week: string) => `${yearPage(week.slice(2, 6))}#${week}`;

export type YearPage = {
  year: number;
  page: string;
  total: number; // alive this year
  already: SiteThing[]; // alive this year, started earlier
  started: SiteThing[];
  ended: SiteThing[];
  posts: SitePost[];
  months: PostGroup[]; // the posts by month, newest first
  kinds: { kind: string; count: number }[];
  work: Activity['years'][number] | null;
  tiles: { count: number; label: string }[]; // the work, as numbers
  weeks: Activity['weeks'];
  older: number | null;
  newer: number | null;
  row: string; // "38 alive · 28 new · 66 posts"
  line: string; // "38 alive · 28 new · 5 ended · 66 posts"
  names: string; // "Cards, Changelog, Clash Royale API Agent Reference, and 25 more"
  share: number; // the row's bar, as a percentage of the busiest year
};

const namesShown = 3;
function nameList(things: SiteThing[]) {
  const titles = things.map((thing) => thing.title);
  if (titles.length <= namesShown) return titles.join(', ');
  return `${titles.slice(0, namesShown).join(', ')}, and ${titles.length - namesShown} more`;
}
function workTiles(work: Activity['years'][number] | null) {
  if (!work) return [];
  const unnamed = work.who.agent - work.who.claude - work.who.codex;
  return [
    { count: work.total, label: work.total === 1 ? 'commit' : 'commits' },
    { count: work.who.claude, label: 'with Claude' },
    { count: work.who.codex, label: 'with Codex' },
    { count: unnamed, label: work.who.claude || work.who.codex ? 'with another agent' : 'with an agent' },
    { count: work.who.me, label: 'by Jamie' },
    { count: work.who.others, label: 'by others' },
    { count: work.publications, label: work.publications === 1 ? 'publication' : 'publications' }
  ].filter((tile) => tile.count > 0);
}
const counted = (count: number) => (count ? [`${count} ${count === 1 ? 'post' : 'posts'}`] : []);

export function buildYearPages(timeline: Timeline, posts: SitePost[], activity: Activity): YearPage[] {
  const live = (thing: SiteThing) => thing.status === 'active' || thing.status === 'dormant';
  const byTitle = (a: SiteThing, b: SiteThing) => a.title.localeCompare(b.title, 'en', { sensitivity: 'base' });
  const span = timeline.lastYear - timeline.firstYear + 1;
  const rows = Array.from({ length: span }, (_, i) => timeline.lastYear - i).map((year) => ({
    year,
    alive: timeline.rows.filter((row) => row.start <= year && row.end >= year)
  }));
  const most = Math.max(1, ...rows.map((row) => row.alive.length));
  return rows.map(({ year, alive }) => {
    const started = alive.filter((row) => row.start === year).map((row) => row.thing);
    const already = alive.filter((row) => row.start < year).map((row) => row.thing);
    const ended = alive.filter((row) => row.end === year && !live(row.thing)).map((row) => row.thing);
    const these = posts.filter((post) => post.date.startsWith(String(year)));
    const work = activity.years.find((item) => item.year === year) ?? null;
    const kinds = [...new Set(these.map((post) => post.kind))].map((kind) => ({
      kind,
      count: these.filter((post) => post.kind === kind).length
    }));
    const lead = [`${alive.length} alive`, ...(started.length ? [`${started.length} new`] : [])];
    return {
      year,
      page: yearPage(year),
      total: alive.length,
      already: already.toSorted(byTitle),
      started: started.toSorted(byTitle),
      ended: ended.toSorted(byTitle),
      posts: these,
      months: groupPosts(these),
      kinds,
      work,
      tiles: workTiles(work),
      weeks: activity.weeks.filter((week) => week.id.slice(2, 6) === String(year)),
      older: year > timeline.firstYear ? year - 1 : null,
      newer: year < timeline.lastYear ? year + 1 : null,
      row: [...lead, ...counted(these.length)].join(' · '),
      line: [...lead, ...(ended.length ? [`${ended.length} ended`] : []), ...counted(these.length)].join(' · '),
      names: nameList(started.toSorted(byTitle)),
      share: Math.round((alive.length / most) * 1000) / 10
    };
  });
}
