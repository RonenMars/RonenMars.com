import { describe, expect, test } from 'vitest';
import { commands, NOT_FOUND_HINT } from './commands';
import { parse } from './parse';
import { execute, findCommand } from './registry';
import type { SiteData } from './site-data';

const data: SiteData = {
  whoami: ['A Name', 'A Role'],
  projects: [
    { slug: 'alpha', tagline: 'first thing', href: '/projects/alpha/' },
    { slug: 'longer-name', tagline: 'second thing', href: '/projects/longer-name/' },
  ],
  posts: [{ title: 'A post', href: '/blog/a-post/' }],
  cv: { label: 'Get it', href: '/cv.pdf' },
  contact: [
    { label: 'Hub · a', href: 'https://hub.example/a' },
    { label: 'In · a', href: 'https://in.example/a' },
  ],
};
const run = (input: string) => execute(input, data).lines.slice(1);

describe('parse', () => {
  test('trims, lowercases and splits on any whitespace', () => {
    expect(parse('  OPEN \t Alpha  beta ')).toEqual({ name: 'open', args: ['alpha', 'beta'] });
  });
  test('an empty line has no name', () => {
    expect(parse('   ')).toEqual({ name: '', args: [] });
  });
});

describe('registry', () => {
  test('aliases resolve to their command', () => {
    expect(findCommand('blog')?.name).toBe('writing');
    expect(findCommand('resume')?.name).toBe('cv');
    expect(run('BLOG')).toEqual(run('writing'));
  });

  test('no name or alias is taken twice, and all are typeable', () => {
    const names = commands.flatMap((c) => [c.name, ...(c.aliases ?? [])]);
    expect(new Set(names).size).toBe(names.length);
    for (const name of names) expect(parse(name)).toEqual({ name, args: [] });
  });

  test('echoes the line as typed, trimmed', () => {
    expect(execute('  WhoAmI ', data).lines[0]).toEqual({ kind: 'prompt', text: 'WhoAmI' });
  });

  test('an empty line prints only the prompt', () => {
    expect(execute('  ', data)).toEqual({ clear: false, lines: [{ kind: 'prompt', text: '' }] });
  });

  test('an unknown command is an error that names help', () => {
    expect(run('deploy now')).toEqual([
      { kind: 'error', text: 'command not found: deploy' },
      { kind: 'hint', text: 'Try: whoami · projects · writing · contact · help' },
      { kind: 'hint', text: 'Or leave the terminal: Esc, or use the menu.' },
    ]);
  });

  test('object property names are not commands', () => {
    expect(run('constructor')[0]).toEqual({ kind: 'error', text: 'command not found: constructor' });
  });

  test('every command the error suggests exists', () => {
    const suggested = NOT_FOUND_HINT.replace('Try: ', '').split(' · ');
    expect(suggested).toHaveLength(5);
    for (const name of suggested) expect(findCommand(name)?.name).toBe(name);
  });

  test('clear empties the screen, and nothing else does', () => {
    expect(execute('clear', data)).toEqual({ clear: true, lines: [] });
    for (const c of commands.filter((c) => c.name !== 'clear')) expect(execute(c.name, data).clear).toBe(false);
  });
});

describe('commands', () => {
  test('whoami', () => {
    expect(run('whoami')).toEqual([
      { kind: 'output', text: 'A Name' },
      { kind: 'output', text: 'A Role' },
      { kind: 'link', text: 'hub.example/a', href: 'https://hub.example/a' },
    ]);
  });

  test('projects lists each project, in columns, then how to open one', () => {
    expect(run('projects')).toEqual([
      { kind: 'link', text: 'alpha         first thing', href: '/projects/alpha/' },
      { kind: 'link', text: 'longer-name   second thing', href: '/projects/longer-name/' },
      { kind: 'hint', text: 'open <name> goes to its page' },
    ]);
  });

  test('open goes to a project page', () => {
    expect(run('open Alpha')).toEqual([{ kind: 'success', text: '/projects/alpha/', href: '/projects/alpha/' }]);
  });

  test('open with no name, or an unknown one, goes nowhere', () => {
    expect(run('open')).toEqual([{ kind: 'hint', text: 'open <name> goes to its page' }]);
    expect(run('open nope')).toEqual([
      { kind: 'error', text: 'project not found: nope' },
      { kind: 'hint', text: 'Try: projects' },
    ]);
  });

  test('writing lists the posts, or says there are none', () => {
    expect(run('writing')).toEqual([{ kind: 'link', text: 'A post', href: '/blog/a-post/' }]);
    expect(execute('writing', { ...data, posts: [] }).lines.slice(1)).toEqual([{ kind: 'hint', text: 'Nothing here yet.' }]);
  });

  test('cv and contact are links', () => {
    expect(run('cv')).toEqual([{ kind: 'link', text: 'Get it', href: '/cv.pdf' }]);
    expect(run('contact')).toEqual([
      { kind: 'link', text: 'Hub · a', href: 'https://hub.example/a' },
      { kind: 'link', text: 'In · a', href: 'https://in.example/a' },
    ]);
  });

  test('help lists every command with its summary', () => {
    const lines = run('help');
    expect(lines).toHaveLength(commands.length);
    commands.forEach((c, i) => {
      expect(lines[i].kind).toBe('output');
      expect(lines[i].text.startsWith(`${c.name} `)).toBe(true);
      expect(lines[i].text.endsWith(`   ${c.summary}`)).toBe(true);
    });
  });

  // Any read outside SiteData's own fields throws, and every href printed must come from the fixture.
  test('no command reads beyond ctx.data', () => {
    const guard = <T extends object>(target: T): T =>
      new Proxy(target, {
        get(t, key) {
          if (!Object.hasOwn(t, key)) throw new Error(`read ${String(key)}`);
          return Reflect.get(t, key);
        },
        set() {
          throw new Error('write');
        },
      });
    const ctx = guard({ data: guard(data) });
    const known = JSON.stringify(data);
    for (const c of commands) {
      for (const args of [[], ['alpha']]) {
        for (const line of c.run(args, ctx)) {
          if (line.href) expect(known).toContain(`"${line.href}"`);
        }
      }
    }
  });
});
