import { allSeries, getPosts, offsiteCanonical, postUrl, seriesUrl } from '../lib/blog';
import { projects, projectUrl } from '../data/projects';

// Published pages only, on every build: drafts never reach the sitemap. Neither does a page
// whose canonical URL is on another site.
export async function GET({ site }) {
  const posts = await getPosts({ includeDrafts: false });
  const urls = [
    { loc: '/' },
    { loc: '/about/' },
    { loc: '/workshop/' },
    { loc: '/projects/' },
    ...projects.map((p) => ({ loc: projectUrl(p) })),
    { loc: '/blog/', lastmod: posts[0] && (posts[0].data.updatedDate ?? posts[0].data.pubDate) },
    ...allSeries(posts).map(({ name }) => ({ loc: seriesUrl(name) })),
    ...posts
      .filter((post) => !offsiteCanonical(post))
      .map((post) => ({ loc: postUrl(post), lastmod: post.data.updatedDate ?? post.data.pubDate })),
  ];
  const body = urls
    .map(({ loc, lastmod }) => {
      const date = lastmod ? `<lastmod>${lastmod.toISOString().slice(0, 10)}</lastmod>` : '';
      return `<url><loc>${new URL(loc, site).href}</loc>${date}</url>`;
    })
    .join('');
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${body}</urlset>`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
}
