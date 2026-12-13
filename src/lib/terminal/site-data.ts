// What the terminal can print, gathered at build time from the modules the pages use.
// Build-time only: it reads cv.js, so client code imports the SiteData type and never this module's code.
import { contact } from '../../data/cv.js';
import { resume } from '../../data/nav.js';
import { projects, projectUrl } from '../../data/projects';
import { getPosts, postUrl } from '../blog';

export type SiteData = {
  whoami: string[];
  projects: { slug: string; tagline: string; href: string }[];
  posts: { title: string; href: string }[];
  cv: { label: string; href: string };
  /** GitHub first. Never the email or the phone number (Figma 30:430). */
  contact: { label: string; href: string }[];
};

export async function getSiteData(): Promise<SiteData> {
  const posts = await getPosts({ includeDrafts: false });
  return {
    // Figma 30:451. cv.js sets the same role and headline in other cases; a test holds them together.
    whoami: [
      contact.name,
      'Senior Software Engineer',
      'AI-native, frontend-oriented full-stack',
      'Mars Agentic Workshop — one person’s workshop',
    ],
    projects: projects.map((p) => ({ slug: p.slug, tagline: p.tagline, href: projectUrl(p) })),
    posts: posts.map((p) => ({ title: p.data.title, href: postUrl(p) })),
    cv: resume,
    contact: [
      { label: 'GitHub · RonenMars', href: `https://${contact.github}` },
      { label: 'LinkedIn · ronen-mars', href: `https://${contact.linkedin}` },
    ],
  };
}
