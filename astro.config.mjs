// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import { satteri } from '@astrojs/markdown-satteri';
import { shikiConfig } from './src/lib/code-blocks.ts';
import { callouts } from './src/lib/callouts.ts';

export default defineConfig({
  site: 'https://www.ronenmars.com',
  // Matches vercel.json `trailingSlash: true`: every page URL ends in `/`.
  trailingSlash: 'always',
  integrations: [mdx()],
  // Keep every <script> as a file: the GA ID is then in the JS bundle, never inlined into the HTML.
  vite: { build: { assetsInlineLimit: 0 } },
  markdown: {
    shikiConfig,
    processor: satteri({ hastPlugins: [callouts] }),
  },
});
