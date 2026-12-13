// The terminal's commands (Figma Terminal window 30:493). Each is a pure function of SiteData, and
// this module imports types only, so the site's data never ends up in the terminal's bundle.
import type { SiteData } from './site-data';

/** `hint` is the muted line. A `success` line with an `href` is a page to go to now; a `link` waits for a click. */
export type TerminalLine = {
  kind: 'prompt' | 'output' | 'success' | 'error' | 'link' | 'hint';
  text: string;
  href?: string;
};

export interface TerminalCommand {
  name: string;
  summary: string;
  aliases?: readonly string[];
  run(args: readonly string[], ctx: { data: SiteData }): TerminalLine[];
}

export const NOT_FOUND_HINT = 'Try: whoami · projects · writing · contact · help';
const OPEN_HINT: TerminalLine = { kind: 'hint', text: 'open <name> goes to its page' };

/** The first column, as wide as its longest entry plus three spaces. */
const column = (names: string[]) => {
  const width = Math.max(0, ...names.map((n) => n.length)) + 3;
  return (name: string) => name.padEnd(width);
};

const link = ({ label, href }: { label: string; href: string }): TerminalLine => ({ kind: 'link', text: label, href });

export const commands: readonly TerminalCommand[] = [
  {
    name: 'whoami',
    summary: 'who runs this workshop',
    run: (_, { data }) => [
      ...data.whoami.map((text): TerminalLine => ({ kind: 'output', text })),
      // The first contact is GitHub, printed as a bare address.
      ...data.contact.slice(0, 1).map(({ href }) => link({ label: href.replace('https://', ''), href })),
    ],
  },
  {
    name: 'projects',
    summary: 'every project on this site',
    run: (_, { data }) => {
      const pad = column(data.projects.map((p) => p.slug));
      return [...data.projects.map((p) => link({ label: pad(p.slug) + p.tagline, href: p.href })), OPEN_HINT];
    },
  },
  {
    name: 'open',
    summary: 'go to a project’s page',
    run: ([name], { data }) => {
      if (!name) return [OPEN_HINT];
      const project = data.projects.find((p) => p.slug === name);
      if (project) return [{ kind: 'success', text: project.href, href: project.href }];
      return [
        { kind: 'error', text: `project not found: ${name}` },
        { kind: 'hint', text: 'Try: projects' },
      ];
    },
  },
  {
    name: 'writing',
    summary: 'published posts',
    aliases: ['blog'],
    run: (_, { data }) =>
      data.posts.length
        ? data.posts.map((p) => link({ label: p.title, href: p.href }))
        : [{ kind: 'hint', text: 'Nothing here yet.' }],
  },
  { name: 'cv', summary: 'the résumé, as a PDF', aliases: ['resume'], run: (_, { data }) => [link(data.cv)] },
  { name: 'contact', summary: 'GitHub and LinkedIn', run: (_, { data }) => data.contact.map(link) },
  {
    name: 'help',
    summary: 'this list',
    run: () => {
      const pad = column(commands.map((c) => c.name));
      return commands.map((c) => ({ kind: 'output', text: pad(c.name) + c.summary }));
    },
  },
  // `execute` empties the screen; there is nothing to print.
  { name: 'clear', summary: 'empty the screen', run: () => [] },
];
