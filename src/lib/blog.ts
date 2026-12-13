import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'blog'>;

// Drafts render in `astro dev`, and on Vercel preview builds only when SHOW_DRAFTS=true.
// A production build never includes them, whatever SHOW_DRAFTS says.
export const showDrafts =
  import.meta.env.DEV ||
  (import.meta.env.SHOW_DRAFTS === 'true' && import.meta.env.VERCEL_ENV !== 'production');

/** Posts visible on this build, newest first. Feeds pass `includeDrafts: false`. */
export async function getPosts({ includeDrafts = showDrafts } = {}): Promise<Post[]> {
  const posts = await getCollection('blog', ({ data }) => includeDrafts || !data.draft);
  return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

export const postUrl = (post: Post) => `/blog/${post.id}/`;

/** The canonical URL when it is on another site; undefined when the post's own page is canonical. */
export const offsiteCanonical = ({ data }: Post) =>
  data.canonicalUrl ?? (data.type === 'external' ? data.externalUrl : undefined);

export function readingMinutes(body = ''): number {
  const words = body.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 230));
}

export const formatDate = (date: Date) =>
  date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC' });

/** Same-series posts in series order. */
export function seriesPosts(post: Post, posts: Post[]): Post[] {
  if (!post.data.series) return [];
  return posts
    .filter((p) => p.data.series === post.data.series)
    .sort((a, b) => (a.data.seriesOrder ?? 0) - (b.data.seriesOrder ?? 0));
}

/** Up to `limit` other posts sharing the most tags. */
export function relatedPosts(post: Post, posts: Post[], limit = 3): Post[] {
  const tags = new Set(post.data.tags);
  return posts
    .filter((p) => p.id !== post.id)
    .map((p) => ({ p, shared: p.data.tags.filter((t) => tags.has(t)).length }))
    .filter(({ shared }) => shared > 0)
    .sort((a, b) => b.shared - a.shared)
    .slice(0, limit)
    .map(({ p }) => p);
}
