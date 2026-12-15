import type { APIRequestContext, Page } from '@playwright/test';

/** Every published page path, read from the built sitemap. */
export async function sitePaths(request: APIRequestContext): Promise<string[]> {
  const xml = await (await request.get('/sitemap.xml')).text();
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
}

/** On a phone the nav sits behind the Menu button; open it so the theme switch and terminal button show. */
export async function openMenu(page: Page) {
  const menu = page.locator('.menu-btn');
  if ((await menu.isVisible()) && (await menu.getAttribute('aria-expanded')) !== 'true') await menu.click();
}
