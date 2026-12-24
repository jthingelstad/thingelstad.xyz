// Check every built file before a build can pass CI or begin publishing. New
// public asset formats must have a MIME type, just as artifact files do.
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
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
const refused = new Set();
for (const key of keys.filter((key) => key.endsWith('.html'))) {
  const html = readFileSync(`${root}${key}`, 'utf8');
  for (const [, attrs, body] of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script\s*>/gi)) {
    if (/\bsrc\s*=/i.test(attrs) || /type\s*=\s*["']?application\/(ld\+)?json["'\s>]?/i.test(attrs)) continue;
    const hash = `'sha256-${createHash('sha256').update(body).digest('base64')}'`;
    if (!directives.get('script-src').includes(hash)) refused.add(`${key}: inline script ${hash} is not in script-src`);
  }
  if (/<[a-z][^>]*\son[a-z]+\s*=/i.test(html)) refused.add(`${key}: an inline event handler`);
  for (const [, tag, origin] of html.matchAll(
    /<(script|img|iframe|audio|video|source)\b[^>]*?\ssrc="(https?:\/\/[^"/]+)/gi
  )) {
    const directive = governs[tag.toLowerCase()];
    if (!directives.get(directive).includes(origin)) refused.add(`${origin} is not in ${directive} (${key})`);
  }
  for (const [, name, origin] of html.matchAll(/\s(data-(?:embed|feed|gallery|site))="(https?:\/\/[^"/]+)/g)) {
    if (!directives.get(governs[name]).includes(origin)) refused.add(`${origin} is not in ${governs[name]} (${key})`);
  }
}
if (refused.size) {
  throw new Error(
    `The Content-Security-Policy (infra/content-security-policy.mjs) would refuse:\n  ${[...refused].slice(0, 20).join('\n  ')}`
  );
}
console.log('Publish plan: every page loads under the Content-Security-Policy.');
