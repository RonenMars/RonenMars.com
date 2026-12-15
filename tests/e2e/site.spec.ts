import { expect, test } from '@playwright/test';
import { sitePaths } from './helpers';

const widths = [320, 390, 768, 1440];

test('every built page returns 200, has one h1 and does not scroll sideways', async ({ page, request }) => {
  const paths = await sitePaths(request);
  expect(paths.length).toBeGreaterThan(5);
  for (const path of paths) {
    for (const width of widths) {
      await page.setViewportSize({ width, height: 900 });
      const response = await page.goto(path);
      expect(response?.status(), `${path} status`).toBe(200);
      await expect(page.locator('h1'), `${path} h1 count`).toHaveCount(1);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      expect(overflow, `${path} at ${width}px overflows by ${overflow}px`).toBeLessThanOrEqual(0);
    }
  }
});
