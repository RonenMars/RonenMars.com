import { expect, test } from '@playwright/test';
import { openMenu } from './helpers';

const theme = (page: import('@playwright/test').Page) => page.locator('html').getAttribute('data-theme');

test.describe('theme switch', () => {
  test.use({ colorScheme: 'dark' });

  test('toggles data-theme and persists across a reload', async ({ page }) => {
    await page.goto('/');
    await openMenu(page);
    await page.getByRole('radio', { name: 'Light' }).check({ force: true });
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
    expect(await page.evaluate(() => localStorage.getItem('theme'))).toBe('light');

    await page.reload();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');

    await openMenu(page);
    await page.getByRole('radio', { name: 'Dark' }).check({ force: true });
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
    await page.reload();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  });

  test('System clears the stored choice', async ({ page }) => {
    await page.goto('/');
    await openMenu(page);
    await page.getByRole('radio', { name: 'Light' }).check({ force: true });
    await page.getByRole('radio', { name: 'System' }).check({ force: true });
    expect(await page.evaluate(() => localStorage.getItem('theme'))).toBeNull();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  });
});

for (const scheme of ['dark', 'light'] as const) {
  test.describe(`with no stored choice and prefers-color-scheme ${scheme}`, () => {
    test.use({ colorScheme: scheme });

    test(`follows the system (${scheme})`, async ({ page }) => {
      await page.goto('/');
      expect(await page.evaluate(() => localStorage.getItem('theme'))).toBeNull();
      expect(await theme(page)).toBe(scheme);
    });
  });
}
