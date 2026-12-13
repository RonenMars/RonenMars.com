// The terminal's behaviour inside its <dialog> (components/terminal/TerminalDialog.astro). Loaded on
// the first open, so a page that never opens the terminal never downloads it.
import { commands, type TerminalLine } from './commands';
import { execute } from './registry';
import type { SiteData } from './site-data';

/** The one command name a half-typed line can still become. */
export function complete(line: string): string | undefined {
  const typed = line.toLowerCase();
  const matches = commands.filter((c) => c.name.startsWith(typed));
  return matches.length === 1 && matches[0].name !== typed ? matches[0].name : undefined;
}

/** Typed lines, kept in memory until the page goes away. */
export function createHistory() {
  const lines: string[] = [];
  let at = 0;
  return {
    add(line: string) {
      if (line.trim()) lines.push(line);
      at = lines.length;
    },
    /** The line one step back or forward, or nothing past either end. */
    move(step: -1 | 1): string | undefined {
      const next = at + step;
      if (next < 0 || next > lines.length) return undefined;
      at = next;
      return lines[at] ?? '';
    },
  };
}

function render({ kind, text, href }: TerminalLine): HTMLElement {
  const row = document.createElement('p');
  row.className = kind;
  if (href) {
    const a = document.createElement('a');
    a.href = href;
    a.textContent = text;
    row.append(a);
  } else if (kind === 'prompt') {
    const command = document.createElement('span');
    command.textContent = text;
    row.append('ronen@maw:~$ ', command);
  } else row.textContent = text;
  return row;
}

export async function createTerminal(dialog: HTMLDialogElement): Promise<{ run(line: string): void }> {
  const response = await fetch('/terminal.json');
  if (!response.ok) throw new Error(`terminal.json: ${response.status}`);
  const data: SiteData = await response.json();

  const body = dialog.querySelector<HTMLElement>('.body')!;
  const log = dialog.querySelector<HTMLElement>('[role="log"]')!;
  const hint = dialog.querySelector<HTMLElement>('.idle')!;
  const input = dialog.querySelector('input')!;
  const history = createHistory();

  const run = (line: string) => {
    history.add(line);
    const { clear, lines } = execute(line, data);
    if (clear) log.replaceChildren();
    log.append(...lines.map(render));
    hint.hidden = !clear;
    body.scrollTop = body.scrollHeight;
    const page = lines.find((l) => l.kind === 'success')?.href;
    if (page) location.assign(page);
  };

  input.addEventListener('keydown', (e) => {
    if (e.isComposing) return;
    if (e.key === 'Enter') {
      run(input.value);
      input.value = '';
      return;
    }
    let line: string | undefined;
    if (e.key === 'ArrowUp') line = history.move(-1);
    else if (e.key === 'ArrowDown') line = history.move(1);
    else if (e.key === 'Tab' && !e.shiftKey) line = complete(input.value);
    if (line === undefined) return;
    e.preventDefault();
    input.value = line;
  });

  return { run };
}
