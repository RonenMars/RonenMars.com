// Checks a production build in dist/. Run after `npm run build`: npm run check:dist. Exit 1 on any failure.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { createHash } from 'node:crypto';
import { gzipSync } from 'node:zlib';

const DIST = 'dist';
const BLOG = 'src/content/blog';
const JS_BUDGET = 10 * 1024;

const files = (dir) => readdirSync(dir, { recursive: true, encoding: 'utf8' });
const read = (dir, file) => readFileSync(join(dir, file), 'utf8');

let failures = 0;
const fail = (msg) => {
  failures++;
  console.log(`FAIL ${msg}`);
};

if (!existsSync(join(DIST, 'index.html'))) {
  console.log('FAIL dist/ has no build: run `npm run build` first');
  process.exit(1);
}

// A draft is any post that does not say `draft: false` (src/content.config.ts).
const drafts = files(BLOG)
  .filter((f) => /\.mdx?$/.test(f))
  .filter((f) => !/^draft:\s*false\s*$/m.test(read(BLOG, f).split(/^---$/m)[1] ?? ''))
  .map((f) => f.replace(/(\/index)?\.mdx?$/, ''));

// No trace of a draft anywhere: its page, links, sitemap, RSS, terminal data or JSON-LD.
const built = files(DIST).filter((f) => /\.(html|xml|json|js|txt)$/.test(f));
for (const slug of drafts) {
  if (existsSync(join(DIST, 'blog', slug))) fail(`draft ${slug}: dist/blog/${slug}/ exists`);
  for (const file of built) if (read(DIST, file).includes(`/blog/${slug}/`)) fail(`draft ${slug}: linked in ${file}`);
}

// The CSP in vercel.json allows inline code only by sha256: every inline <script> and <style> in dist/ must be listed in it.
const csp = JSON.parse(readFileSync('vercel.json', 'utf8'))
  .headers.flatMap((h) => h.headers)
  .find((h) => h.key === 'Content-Security-Policy').value;
const cspHash = (body) => `'sha256-${createHash('sha256').update(body).digest('base64')}'`;

const tags = (html, name) => html.match(new RegExp(`<${name}\\b(?:[^>"']|"[^"]*"|'[^']*')*>`, 'gi')) ?? [];
const attr = (tag, name) => tag.match(new RegExp(`\\s${name}(?:=(?:"([^"]*)"|'([^']*)'|([^\\s>]+))|(?=[\\s/>]))`, 'i'));
const value = (tag, name) => {
  const m = attr(tag, name);
  return m ? (m[1] ?? m[2] ?? m[3] ?? '') : undefined;
};

/** A local script and everything it imports statically. `import()` loads later, so it is not first load. */
function withImports(src, seen) {
  if (seen.has(src)) return seen;
  seen.add(src);
  const js = read(DIST, src);
  for (const [, spec] of js.matchAll(/(?:\bimport|\bfrom)\s*["'](\.{1,2}\/[^"']+)["']/g)) {
    withImports(join(dirname(src), spec), seen);
  }
  return seen;
}

let heaviest = { page: '', bytes: 0 };
const pages = built.filter((f) => f.endsWith('.html'));
for (const page of pages) {
  const html = read(DIST, page).replace(/<!--[\s\S]*?-->/g, '');
  const scripts = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)];
  const markup = html.replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/gi, '');

  const h1 = tags(markup, 'h1').length;
  if (h1 !== 1) fail(`${page}: ${h1} h1 elements`);
  if (!markup.match(/<title>[^<]+<\/title>/i)) fail(`${page}: no <title>`);
  if (!tags(markup, 'link').some((t) => value(t, 'rel') === 'canonical' && value(t, 'href'))) fail(`${page}: no canonical`);
  if (!tags(markup, 'meta').some((t) => value(t, 'name') === 'description' && value(t, 'content'))) {
    fail(`${page}: no meta description`);
  }
  for (const img of tags(markup, 'img')) {
    for (const name of ['alt', 'width', 'height']) if (!attr(img, name)) fail(`${page}: img without ${name}: ${img}`);
  }

  for (const [, body] of html.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/gi)) {
    if (!csp.includes(cspHash(body))) fail(`${page}: inline style ${cspHash(body)} is not in the CSP in vercel.json`);
  }

  const local = new Set();
  let bytes = 0;
  for (const [, attrs, body] of scripts) {
    const tag = `<script${attrs}>`;
    if (value(tag, 'type') === 'application/ld+json') continue;
    const src = value(tag, 'src');
    if (src === undefined) {
      bytes += gzipSync(body).length;
      if (!csp.includes(cspHash(body))) fail(`${page}: inline script ${cspHash(body)} is not in the CSP in vercel.json`);
    }
    else if (src.startsWith('/') && !src.startsWith('//')) withImports(src.slice(1), local);
    else fail(`${page}: third-party script ${src}`);
  }
  for (const file of local) bytes += gzipSync(read(DIST, file)).length;
  if (bytes > JS_BUDGET) fail(`${page}: ${bytes} B gzip of first-load JS, budget ${JS_BUDGET}`);
  if (bytes > heaviest.bytes) heaviest = { page, bytes };
}

console.log(`${pages.length} pages, ${drafts.length} drafts, heaviest first-load JS ${heaviest.bytes} B gzip (${heaviest.page})`);
console.log(`failures: ${failures}`);
process.exit(failures ? 1 : 0);
