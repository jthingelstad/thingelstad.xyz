// The one Markdown renderer: the pages, the feeds and the documents on artifact pages all go through it. Raw HTML
// in a source is shown as text, never run.
import markdownIt from 'markdown-it';

export const markdown = markdownIt({ html: false, linkify: true, typographer: true });

// A project's own Markdown file as its artifact page shows it. The page already has the file's title as its h1, so
// the file's own first heading goes when it opens the file, and the rest start at h2. Its links were written for the
// place it lived: a relative one is resolved against its source on GitHub when it has one, and is plain words
// otherwise. A picture it names is not kept here, so its alt text stands in.
const documents = markdownIt({ html: false, linkify: true, typographer: false });
export function renderDocument(text: string, source?: string) {
  const tokens = documents.parse(text.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/, ''), {});
  if (tokens[0]?.type === 'heading_open' && tokens[0].tag === 'h1') tokens.splice(0, 3);
  const levels = tokens.filter((t) => t.type === 'heading_open').map((t) => Number(t.tag[1]));
  const shift = levels.length ? 2 - Math.min(...levels) : 0;
  for (const token of tokens) {
    if (token.type === 'heading_open' || token.type === 'heading_close')
      token.tag = `h${Math.min(6, Number(token.tag[1]) + shift)}`;
    if (!token.children) continue;
    const dropped: boolean[] = [];
    for (const child of token.children) {
      if (child.type === 'image') {
        child.type = 'text';
        child.tag = '';
      } else if (child.type === 'link_open') {
        const href = String(child.attrGet('href') ?? '');
        const kept = /^(https?|mailto):/.test(href)
          ? href
          : source && /^https:\/\/github\.com\//.test(source) && !href.startsWith('#')
            ? new URL(href, source).href
            : null;
        dropped.push(!kept);
        if (kept) child.attrSet('href', kept);
        else child.hidden = true;
      } else if (child.type === 'link_close') child.hidden = dropped.pop() ?? false;
    }
    token.children = token.children.filter((child) => !(child.hidden && child.type.startsWith('link_')));
  }
  // A wide table or code block scrolls in its own box, so the page never does.
  return documents.renderer
    .render(tokens, documents.options, {})
    .replaceAll('<table>', '<div class="document-table" tabindex="0" role="region" aria-label="Table"><table>')
    .replaceAll('</table>', '</table></div>')
    .replaceAll('<pre>', '<pre tabindex="0">');
}
