// Checks src/styles/tokens.css against the Figma variables and validates every colour pairing (WCAG 2.x).
// Run: npm run check:tokens. Exit 1 on any drift, failed pairing or wordmark-token leak.
// FIGMA mirrors the Semantic collection (23:15), modes dark 23:1 and Light 94:0, read back 2026-12-07
// (gate-4 DESIGN-TOKENS.md §2). Update it only from Figma, never from tokens.css.
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const FIGMA = {
  dark: {
    'bg-page': '#090b0e', 'bg-deep': '#070b11', 'bg-panel': '#0f1e35',
    'text-primary': '#f4f7fb', 'text-secondary': '#9fb0c8', 'text-muted': '#7a8da8', 'text-on-accent': '#090b0e',
    'accent-identity': '#f4f7fb', 'accent-engineering': '#63b3ff', 'accent-experimentation': '#f08a24',
    'border-decor': '#1a2d47', 'border-control': '#4a6388', 'focus-ring': '#63b3ff',
    'status-success': '#4ade80', 'status-error': '#ff7a7a',
    'brand-wordmark-ronen': '#6c7d95', 'brand-wordmark-mars': '#f4f7fb',
    'brand-wordmark-agentic': '#4e98e3', 'brand-wordmark-workshop': '#d6791a',
  },
  light: {
    'bg-page': '#f4f7fb', 'bg-deep': '#eff3f8', 'bg-panel': '#ffffff',
    'text-primary': '#101827', 'text-secondary': '#3a4b66', 'text-muted': '#53657e', 'text-on-accent': '#ffffff',
    'accent-identity': '#101827', 'accent-engineering': '#205da5', 'accent-experimentation': '#a85a08',
    'border-decor': '#d5dde9', 'border-control': '#6f819c', 'focus-ring': '#205da5',
    'status-success': '#16794a', 'status-error': '#b42323',
    'brand-wordmark-ronen': '#6c7d95', 'brand-wordmark-mars': '#101827',
    'brand-wordmark-agentic': '#4e98e3', 'brand-wordmark-workshop': '#d6791a',
  },
};

// Brand tokens the spec defines outside Figma (gate4.md §4), held to their value like the Figma ones.
const SPEC = { 'brand-signature': '#4e98e3' };

const css = readFileSync('src/styles/tokens.css', 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
const block = (selector) => {
  const start = css.indexOf(selector);
  if (start < 0) throw new Error(`tokens.css: no block for ${selector}`);
  const body = css.slice(css.indexOf('{', start) + 1, css.indexOf('}', start));
  return Object.fromEntries([...body.matchAll(/--maw-([\w-]+):\s*([^;]+);/g)].map((m) => [m[1], m[2].trim().toLowerCase()]));
};
const dark = block(":root[data-theme='dark']");
// Light inherits what it does not redeclare (the fixed wordmark colours) from the dark block.
const CSS = { dark, light: { ...dark, ...block(":root[data-theme='light']") } };

let failures = 0;
const fail = (msg) => {
  failures++;
  console.log(`FAIL ${msg}`);
};

for (const theme of ['dark', 'light']) {
  const expected = { ...FIGMA[theme], ...SPEC };
  for (const [name, hex] of Object.entries(expected)) {
    if (CSS[theme][name] !== hex) fail(`drift ${theme} --maw-${name}: css ${CSS[theme][name]} figma ${hex}`);
  }
  for (const name of Object.keys(CSS[theme])) if (!(name in expected)) fail(`drift ${theme} --maw-${name}: not in Figma`);
}

const lum = (hex) => {
  const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  const [r, g, b] = c.map((x) => (x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a, b) => {
  const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

// Same rules as gate-4 scripts/contrast.py. Wordmark pairs are reported, never gated (logotype exception, D4).
const SURF = ['bg-page', 'bg-deep', 'bg-panel'];
const TEXT = ['text-primary', 'text-secondary', 'text-muted', 'accent-engineering', 'accent-experimentation', 'status-success', 'status-error'];
const RULES = [
  ...TEXT.map((fg) => [fg, SURF, 4.5]),
  ['border-control', ['bg-page', 'bg-deep'], 3],
  ['focus-ring', SURF, 3],
];
const FILLS = ['text-primary', 'accent-engineering', 'accent-experimentation', 'status-success', 'status-error'];

for (const theme of ['dark', 'light']) {
  const t = CSS[theme];
  const pairs = [
    ...RULES.flatMap(([fg, surfaces, min]) => surfaces.map((bg) => [fg, bg, min])),
    ...FILLS.map((fill) => ['text-on-accent', fill, 4.5]),
  ];
  for (const [fg, bg, min] of pairs) {
    const r = ratio(t[fg], t[bg]);
    if (r < min) fail(`contrast ${theme} ${fg} on ${bg}: ${r.toFixed(2)} < ${min}`);
  }
  console.log(`${theme}: ${pairs.length} pairings checked`);
  for (const w of ['ronen', 'mars', 'agentic', 'workshop']) {
    const r = ratio(t[`brand-wordmark-${w}`], t['bg-page']);
    console.log(`  info ${w.padEnd(8)} on bg-page ${r.toFixed(2)} (logotype exception)`);
  }
}

// Code-line tints (tokens.css `color-mix`): text must read on the tint (4.5) and the line-edge bar, in the source colour, must show against it (3).
const mix = (a, b, pct) =>
  '#' + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * pct + parseInt(b.slice(i, i + 2), 16) * (1 - pct)).toString(16).padStart(2, '0')).join('');
const TINTS = [...css.matchAll(/--maw-(code-[\w-]+):\s*color-mix\(in srgb,\s*var\(--maw-([\w-]+)\)\s*(\d+)%,\s*var\(--maw-([\w-]+)\)\)/g)];
if (TINTS.length !== 3) fail(`expected 3 code-line tints in tokens.css, found ${TINTS.length}`);
for (const theme of ['dark', 'light']) {
  const t = CSS[theme];
  for (const [, name, src, pct, base] of TINTS) {
    const bg = mix(t[src], t[base], Number(pct) / 100);
    for (const [fg, min] of [['text-primary', 4.5], ['text-secondary', 4.5], [src, 3]]) {
      const r = ratio(t[fg], bg);
      if (r < min) fail(`contrast ${theme} ${fg} on ${name} (${bg}): ${r.toFixed(2)} < ${min}`);
    }
  }
  console.log(`${theme}: ${TINTS.length * 3} code-tint pairings checked`);
}

// Logotype isolation: only tokens.css and the wordmark component may read --maw-brand-wordmark-*.
const ALLOWED = new Set(['src/styles/tokens.css', 'src/components/brand/Wordmark.astro']);
const walk = (dir) =>
  readdirSync(dir).flatMap((f) => (statSync(join(dir, f)).isDirectory() ? walk(join(dir, f)) : [join(dir, f)]));
for (const file of walk('src')) {
  if (!ALLOWED.has(file) && readFileSync(file, 'utf8').includes('--maw-brand-wordmark-')) {
    fail(`logotype leak: ${file} reads --maw-brand-wordmark-*`);
  }
}

console.log(`failures: ${failures}`);
process.exit(failures ? 1 : 0);
