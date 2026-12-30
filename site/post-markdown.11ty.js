// Each post is also published as Markdown at /posts/<id>.md.
import { postMarkdown } from '../collection/records.ts';

export const data = {
  pagination: { data: 'site.posts', size: 1, alias: 'post' },
  permalink: (data) => data.post.markdown,
  eleventyExcludeFromCollections: true
};
export function render(data) {
  return postMarkdown(data.post);
}
