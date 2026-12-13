/// <reference types="vitest/config" />
import { getViteConfig } from 'astro/config';

// Astro's Vite config, so tests resolve `astro:content` and image imports like the build does.
export default getViteConfig({ test: { include: ['src/**/*.test.ts'] } });
