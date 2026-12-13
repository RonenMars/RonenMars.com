import { commands, NOT_FOUND_HINT, type TerminalCommand, type TerminalLine } from './commands';
import { parse } from './parse';
import type { SiteData } from './site-data';

export const findCommand = (name: string): TerminalCommand | undefined =>
  commands.find((c) => c.name === name || c.aliases?.includes(name));

/** Runs one typed line. The caller empties the screen when `clear` is set, then appends `lines`. */
export function execute(input: string, data: SiteData): { clear: boolean; lines: TerminalLine[] } {
  const { name, args } = parse(input);
  const command = findCommand(name);
  if (command?.name === 'clear') return { clear: true, lines: [] };

  const lines: TerminalLine[] = [{ kind: 'prompt', text: input.trim() }];
  if (command) lines.push(...command.run(args, { data }));
  else if (name) {
    lines.push(
      { kind: 'error', text: `command not found: ${name}` },
      { kind: 'hint', text: NOT_FOUND_HINT },
      { kind: 'hint', text: 'Or leave the terminal: Esc, or use the menu.' },
    );
  }
  return { clear: false, lines };
}
