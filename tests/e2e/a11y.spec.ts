import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { sitePaths } from './helpers';

// Pages by name; a project and a post are the first published ones in the sitemap.
const pages: Record<string, (paths: string[]) => string | undefined> = {
  home: () => '/',
  'projects index': () => '/projects/',
  project: (paths) => paths.find((p) => /^\/projects\/[^/]+\/$/.test(p)),
  about: () => '/about/',
  workshop: () => '/workshop/',
  'blog index': () => '/blog/',
  post: (paths) => paths.find((p) => /^\/blog\/(?!series\/)[^/]+\/$/.test(p)),
  '404': () => '/no-such-page/',
};

for (const theme of ['dark', 'light'] as const) {
  test.describe(`${theme} theme`, () => {
    test.use({ colorScheme: theme });

    for (const [name, pick] of Object.entries(pages)) {
      test(`${name} has no wcag2a or wcag2aa violations`, async ({ page, request }) => {
        const path = pick(await sitePaths(request));
        expect(path, `a published ${name} exists`).toBeTruthy();
        await page.goto(path!);
        await expect(page.locator('html')).toHaveAttribute('data-theme', theme);
        const { violations } = await new AxeBuilder({ page })
          .withTags(['wcag2a', 'wcag2aa'])
          // The wordmark is a logotype, exempt from WCAG 1.4.3 (owner decision D4, see tokens.css).
          .exclude('[data-logotype]')
          .analyze();
        expect(violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).join(' | ')}`)).toEqual([]);
      });
    }
  });
}
