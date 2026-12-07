// Creates src/content/blog/<slug>/index.md with valid frontmatter, as a draft.
// Usage: npm run new-post -- <slug> ["Title"]
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';

const [slug, title = 'Untitled'] = process.argv.slice(2);
if (!slug || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) {
  console.error('Usage: npm run new-post -- <slug> ["Title"]  (slug: lowercase letters, digits and hyphens)');
  process.exit(1);
}

const dir = new URL(`../src/content/blog/${slug}/`, import.meta.url);
if (existsSync(dir)) {
  console.error(`src/content/blog/${slug}/ already exists`);
  process.exit(1);
}

const today = new Date().toLocaleDateString('en-CA'); // YYYY-MM-DD, local time
mkdirSync(dir, { recursive: true });
writeFileSync(
  new URL('index.md', dir),
  `---
title: ${JSON.stringify(title)}
description: "One or two sentences for search results and social previews."
pubDate: ${today}
draft: true
tags: []
# series: threadbase
# seriesOrder: 1
# heroImage: ./cover.png
# heroImageAlt: "Describe the image"
# toc: false  # unset shows a table of contents at three or more ## sections
---

Write the article here.
`,
);
console.log(`Created src/content/blog/${slug}/index.md (draft). Preview it with npm run dev at /blog/${slug}/`);
