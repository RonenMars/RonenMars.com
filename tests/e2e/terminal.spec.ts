import { expect, test } from '@playwright/test';
import { openMenu } from './helpers';

test('the shortcut opens the terminal, Escape closes it and focus returns to the trigger', async ({ page }) => {
  await page.goto('/');
  await openMenu(page);
  const trigger = page.locator('[data-open-terminal]');
  const dialog = page.locator('dialog#terminal');
  await expect(dialog).toBeHidden();

  // The page picks Cmd or Ctrl from the browser's reported platform and says which in aria-keyshortcuts.
  const keys = await trigger.getAttribute('aria-keyshortcuts');
  expect(keys).toMatch(/^(Meta|Control)\+K$/);
  await trigger.focus();
  await page.keyboard.press(keys!);
  await expect(dialog).toBeVisible();
  await expect(page.locator('#terminal-input')).toBeFocused();

  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  await expect(trigger).toBeFocused();
});

test('clicking the trigger opens the terminal and focus returns to it on close', async ({ page }) => {
  await page.goto('/');
  await openMenu(page);
  const trigger = page.locator('[data-open-terminal]');
  await trigger.click();
  await expect(page.locator('dialog#terminal')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.locator('dialog#terminal')).toBeHidden();
  await expect(trigger).toBeFocused();
});
