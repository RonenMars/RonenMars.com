// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';

export default defineConfig({
  site: 'https://www.ronenmars.com',
  // Matches vercel.json `trailingSlash: true`: every page URL ends in `/`.
  trailingSlash: 'always',
  integrations: [mdx()],
  markdown: {
    // Both themes as CSS variables; prose.css picks one per site theme.
    shikiConfig: { themes: { light: 'github-light', dark: 'github-dark' }, defaultColor: false },
  },
});
