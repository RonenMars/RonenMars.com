import { expect, test } from 'vitest';
import { projects } from './projects';

const slugs = projects.map((p) => p.slug);

test('slugs are unique, lowercase and hyphenated', () => {
  expect(new Set(slugs).size).toBe(slugs.length);
  for (const slug of slugs) expect(slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
});

test('every featured project has a screenshot', () => {
  const featured = projects.filter((p) => p.featured);
  expect(featured.length).toBeGreaterThan(0);
  for (const p of featured) expect(p.screenshots, p.slug).not.toHaveLength(0);
});

test('a light screenshot that reuses the dark file is declared as a fallback', () => {
  for (const p of projects) {
    for (const shot of p.screenshots) {
      if ('src' in shot.light) expect(shot.light.src, `${p.slug} ${shot.viewport}`).not.toEqual(shot.dark.src);
      else expect(shot.light.reason, `${p.slug} ${shot.viewport}`).not.toBe('');
    }
  }
});

test('every relatedProjects slug in a post names a project', () => {
  const posts = Object.entries(
    import.meta.glob<string>('../content/blog/**/*.{md,mdx}', { query: '?raw', import: 'default', eager: true }),
  );
  expect(posts.length).toBeGreaterThan(0);
  for (const [file, source] of posts) {
    const frontmatter = source.split(/^---$/m)[1];
    // Both YAML forms: `relatedProjects: [a, b]` and a block of `- a` lines.
    const list = frontmatter.match(/^relatedProjects:(.*(?:\n[ \t]+-.*)*)/m)?.[1] ?? '';
    for (const slug of list.match(/[\w-]*\w/g) ?? []) expect(slugs, file).toContain(slug);
  }
});
