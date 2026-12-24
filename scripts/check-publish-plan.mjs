// Check every built file before a build can pass CI or begin publishing. New
// public asset formats must have a MIME type, just as artifact files do.
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { Parser } from 'htmlparser2';
import { contentSecurityPolicy } from '../infra/content-security-policy.mjs';
import { contentTypeFor, publishOrder } from './publish-plan.mjs';

const root = fileURLToPath(new URL('../_site/', import.meta.url));
const keys = publishOrder(root);
for (const key of keys) contentTypeFor(key);
console.log(`Publish plan: all ${keys.length} built files have content types.`);

// Every page must load under the Content-Security-Policy the distribution
// sends: each inline script named by its hash, each outside host named in the
// directive that governs it. A page that needs more changes
// infra/content-security-policy.mjs, through a change set, before it is built.
const directives = new Map(
  contentSecurityPolicy.split('; ').map((part) => {
    const [name, ...sources] = part.split(' ');
    return [name, sources];
  })
);
const governs = {
  script: 'script-src',
  img: 'img-src',
  iframe: 'frame-src',
  audio: 'media-src',
  video: 'media-src',
  source: 'media-src',
  'data-embed': 'frame-src',
  'data-feed': 'connect-src',
  'data-gallery': 'connect-src',
  'data-site': 'connect-src'
};
const dataSources = ['data-embed', 'data-feed', 'data-gallery', 'data-site'];
const refused = new Set();
const allow = (directive, value, key) => {
  const origin = /^https?:\/\/[^/]+/.exec(value ?? '')?.[0];
  if (origin && !directives.get(directive).includes(origin)) refused.add(`${origin} is not in ${directive} (${key})`);
};
for (const key of keys.filter((key) => key.endsWith('.html'))) {
  let inline = null;
  const parser = new Parser({
    onopentag(tag, attrs) {
      if (Object.keys(attrs).some((name) => name.startsWith('on'))) refused.add(`${key}: an inline event handler`);
      if (governs[tag]) allow(governs[tag], attrs.src, key);
      for (const name of dataSources) allow(governs[name], attrs[name], key);
      const data = ['application/json', 'application/ld+json'].includes((attrs.type ?? '').trim().toLowerCase());
      if (tag === 'script' && attrs.src === undefined && !data) inline = '';
    },
    ontext(text) {
      if (inline !== null) inline += text;
    },
    onclosetag(tag) {
      if (tag !== 'script' || inline === null) return;
      const hash = `'sha256-${createHash('sha256').update(inline).digest('base64')}'`;
      if (!directives.get('script-src').includes(hash))
        refused.add(`${key}: inline script ${hash} is not in script-src`);
      inline = null;
    }
  });
  parser.end(readFileSync(`${root}${key}`, 'utf8'));
}
if (refused.size) {
  throw new Error(
    `The Content-Security-Policy (infra/content-security-policy.mjs) would refuse:\n  ${[...refused].slice(0, 20).join('\n  ')}`
  );
}
console.log('Publish plan: every page loads under the Content-Security-Policy.');
