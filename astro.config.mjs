// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';

export default defineConfig({
  site: 'https://www.ronenmars.com',
  // Matches vercel.json `trailingSlash: true`: every page URL ends in `/`.
  trailingSlash: 'always',
  integrations: [mdx()],
  // Keep every <script> as a file: the GA ID is then in the JS bundle, never inlined into the HTML.
  vite: { build: { assetsInlineLimit: 0 } },
  markdown: {
    // Both themes as CSS variables; prose.css picks one per site theme.
    shikiConfig: { themes: { light: 'github-light-high-contrast', dark: 'github-dark' }, defaultColor: false },
  },
});
