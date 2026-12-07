import rss from '@astrojs/rss';
import { getPosts, postUrl } from '../../lib/blog';

// Published posts only, on every build: drafts never reach the feed.
export async function GET(context) {
  const posts = await getPosts({ includeDrafts: false });
  return rss({
    title: 'Ronen Mars — Blog',
    description: 'Articles by Ronen Mars on frontend architecture, developer tooling, and building Threadbase.',
    site: context.site,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.pubDate,
      link: postUrl(post),
      categories: post.data.tags,
    })),
    customData: '<language>en</language>',
  });
}
