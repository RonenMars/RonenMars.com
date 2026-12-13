import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// One folder per article: src/content/blog/<slug>/index.md (or .mdx), with its images
// beside it. The folder name is the slug and the URL: /blog/<slug>/.
const blog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: ({ image }) =>
    z
      .object({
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
        /** What the entry is. `external` is a summary of an article published elsewhere. */
        type: z.enum(['article', 'note', 'external', 'talk']).default('article'),
        /** The original: required for `external` and `talk`. */
        externalUrl: z.url().optional(),
        /** Only for a full copy of something published elsewhere. Unset: this page, or `externalUrl` for `external`. */
        canonicalUrl: z.url().optional(),
        publisher: z.string().optional(),
        /** YouTube id: required for `talk`. */
        videoId: z
          .string()
          .regex(/^[\w-]{11}$/)
          .optional(),
        featured: z.boolean().default(false),
        /** Project slugs from src/data/projects.ts. */
        relatedProjects: z.array(z.string()).default([]),
        cta: z
          .object({
            text: z.string(),
            label: z.string(),
            href: z.url(),
          })
          .optional(),
      })
      .superRefine((d, ctx) => {
        const need = (field: 'externalUrl' | 'videoId' | 'heroImageAlt', why: string) => {
          if (!d[field]) ctx.addIssue({ code: 'custom', path: [field], message: `${field} is required ${why}` });
        };
        if (d.type === 'external' || d.type === 'talk') need('externalUrl', `when type is ${d.type}`);
        if (d.type === 'talk') need('videoId', 'when type is talk');
        if (d.heroImage) need('heroImageAlt', 'with heroImage');
      }),
});

export const collections = { blog };
