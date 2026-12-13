import { beforeEach, expect, test, vi } from 'vitest';
import { contact, identity } from '../../data/cv.js';
import { projects } from '../../data/projects';
import { execute } from './registry';

type Entry = { id: string; data: { title: string; draft: boolean; pubDate: Date; tags: string[] } };
const post = (id: string, draft: boolean, day: number): Entry => ({
  id,
  data: { title: `Title of ${id}`, draft, pubDate: new Date(Date.UTC(2026, 0, day)), tags: [] },
});
const collection = vi.hoisted(() => ({ entries: [] as unknown[] }));

vi.mock('astro:content', () => ({
  getCollection: async (_: string, keep: (e: unknown) => boolean = () => true) => collection.entries.filter(keep),
}));

const { getSiteData } = await import('./site-data');

beforeEach(() => {
  collection.entries = [post('older-post', false, 1), post('secret-draft', true, 3), post('newer-post', false, 2)];
});

test('holds published posts only, newest first, even where drafts are shown', async () => {
  const { showDrafts } = await import('../blog');
  expect(showDrafts).toBe(true); // as in `astro dev`: the fixture draft would show if the builder let it
  const data = await getSiteData();
  expect(data.posts).toEqual([
    { title: 'Title of newer-post', href: '/blog/newer-post/' },
    { title: 'Title of older-post', href: '/blog/older-post/' },
  ]);
  expect(JSON.stringify(data)).not.toContain('secret-draft');
});

test('the projects command lists exactly the published projects', async () => {
  const { lines } = execute('projects', await getSiteData());
  const listed = lines.filter((l) => l.kind === 'link');
  expect(listed.map((l) => l.href)).toEqual(projects.map((p) => `/projects/${p.slug}/`));
  listed.forEach((l, i) => {
    expect(l.text.startsWith(`${projects[i].slug} `)).toBe(true);
    expect(l.text.endsWith(`   ${projects[i].tagline}`)).toBe(true);
  });
});

test('whoami is the Figma copy, and matches cv.js apart from case', async () => {
  const { whoami } = await getSiteData();
  expect(whoami).toEqual([
    'Ronen Mars',
    'Senior Software Engineer',
    'AI-native, frontend-oriented full-stack',
    'Mars Agentic Workshop — one person’s workshop',
  ]);
  expect(whoami[0]).toBe(contact.name);
  expect(whoami[1].toLowerCase()).toBe(identity.role.split(' · ')[0].toLowerCase());
  expect(whoami[2].toLowerCase()).toBe(identity.headline.toLowerCase());
});

test('holds the profile links, and no email or phone', async () => {
  const data = await getSiteData();
  expect(data.contact.map((c) => c.href)).toEqual(['https://github.com/RonenMars', 'https://linkedin.com/in/ronen-mars']);
  const json = JSON.stringify(data);
  for (const secret of [contact.email, contact.phone, contact.phoneHref]) expect(json).not.toContain(secret);
});

test('survives the trip through JSON', async () => {
  const data = await getSiteData();
  expect(JSON.parse(JSON.stringify(data))).toEqual(data);
});
