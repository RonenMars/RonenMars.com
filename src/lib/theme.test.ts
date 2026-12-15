import { describe, expect, test } from 'vitest';
import layout from '../layouts/SiteLayout.astro?raw';

// The pre-paint theme script is inline in SiteLayout, so the test runs that exact text.
const script = layout.match(/<script is:inline>([\s\S]*?)<\/script>/)![1];

function run(saved: string | null, prefersLight = false, storageThrows = false) {
  const store = new Map(saved === null ? [] : [['theme', saved]]);
  const html = { dataset: {} as { theme?: string } };
  const meta = { content: '' };
  const localStorage = {
    getItem: (key: string) => {
      if (storageThrows) throw new Error('blocked');
      return store.get(key) ?? null;
    },
    setItem: (key: string, value: string) => void store.set(key, value),
  };
  new Function('localStorage', 'matchMedia', 'document', script)(
    localStorage,
    (query: string) => ({ matches: query === '(prefers-color-scheme: light)' && prefersLight }),
    { documentElement: html, querySelector: () => meta },
  );
  return { theme: html.dataset.theme, stored: store.get('theme') ?? null, color: meta.content };
}

describe('theme before first paint', () => {
  test('with nothing saved, follows the system and stores nothing', () => {
    expect(run(null, false)).toEqual({ theme: 'dark', stored: null, color: '#090B0E' });
    expect(run(null, true)).toEqual({ theme: 'light', stored: null, color: '#F4F7FB' });
  });

  test('a saved dark or light beats the system', () => {
    expect(run('dark', true).theme).toBe('dark');
    expect(run('light', false).theme).toBe('light');
  });

  test('the old MARS/OS names migrate once', () => {
    expect(run('terminal', true)).toMatchObject({ theme: 'dark', stored: 'dark' });
    expect(run('desktop', false)).toMatchObject({ theme: 'light', stored: 'light' });
  });

  test('an unknown value follows the system', () => {
    expect(run('neon', false).theme).toBe('dark');
    expect(run('neon', true).theme).toBe('light');
  });

  test('blocked storage follows the system', () => {
    expect(run('dark', true, true).theme).toBe('light');
  });
});
