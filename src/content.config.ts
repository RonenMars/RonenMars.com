import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// One folder per article: src/content/blog/<slug>/index.md (or .mdx), with its images
// beside it. The folder name is the slug and the URL: /blog/<slug>/.
const blog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      pubDate: z.coerce.date(),
      updatedDate: z.coerce.date().optional(),
      draft: z.boolean().default(true),
      tags: z.array(z.string()).default([]),
      series: z.string().optional(),
      seriesOrder: z.number().int().positive().optional(),
      heroImage: image().optional(),
      heroImageAlt: z.string().optional(),
      author: z.string().default('Ronen Mars'),
      /** Table of contents. Unset: shown when the post has three or more sections. */
      toc: z.boolean().optional(),
      cta: z
        .object({
          text: z.string(),
          label: z.string(),
          href: z.url(),
        })
        .optional(),
    }),
});

export const collections = { blog };
