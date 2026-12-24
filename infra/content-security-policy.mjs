// The Content-Security-Policy the distribution sends with every response
// (infra/templates.mjs). A page may load only what is named here, so a new
// inline script, a gadget that reads another site, or an image from a new host
// needs a line in this file, and a reviewed change set, before it is published.
// scripts/check-publish-plan.mjs fails the build when a built page needs
// something this policy does not allow.
const tinylytics = 'https://tinylytics.app';

// The sites the gadgets read. Each is one gadget's own data.
const gadgetSources = [
  'https://rpc-gbc.gnosischain.com', // Gnosis Validator: the chain's public node
  'https://throwingwood.com', // Kubb: Throwing Wood for the web, the embed and where it redirects
  'https://play.throwingwood.com',
  'https://links.thingelstad.xyz', // Linking Things: links saved on this day
  'https://weekly.thingelstad.com', // The Weekly Thing: the newest issue
  'https://nnxyz.thingelstad.xyz' // nnxyz: the drawings
];

// Inline scripts, each by the SHA-256 of its text: the hash router of the
// things page and the interview session list.
const inlineScripts = [
  "'sha256-qgcoEk9fSaqV6lBgsb8+4sW/hePhsX9nXuh8aIDHVWA='",
  "'sha256-N8UD94lJxEE4aECHUwTYp+De2/dISlbZcMvtyXTo2+0='"
];

export const contentSecurityPolicy = [
  "default-src 'none'",
  // 'wasm-unsafe-eval' is Pagefind, the search index reader.
  `script-src 'self' 'wasm-unsafe-eval' ${tinylytics} ${inlineScripts.join(' ')}`,
  // Pages carry style attributes (colors and sizes from the data).
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: https://thingy.thingelstad.xyz https://avatars.micro.blog",
  "font-src 'self'",
  "media-src 'self'",
  `connect-src 'self' ${tinylytics} ${gadgetSources.join(' ')}`,
  'frame-src https://throwingwood.com https://play.throwingwood.com',
  "manifest-src 'self'",
  "base-uri 'none'",
  "form-action 'self'",
  "frame-ancestors 'none'"
].join('; ');
