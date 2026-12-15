// The terminal's shortcut: Cmd+K on macOS and iOS, Ctrl+K elsewhere. Wired up in
// components/terminal/TerminalDialog.astro; the nav button renders shortcut(false) on the server.

export function isMac(nav: { platform: string; userAgentData?: { platform?: string } }): boolean {
  return /^(mac|iphone|ipad|ipod)/i.test(nav.userAgentData?.platform || nav.platform);
}

/** The button's text and its aria-keyshortcuts value. */
export const shortcut = (mac: boolean) =>
  mac ? { text: '(Cmd+K)', keys: 'Meta+K' } : { text: '(Ctrl+K)', keys: 'Control+K' };

type Keys = Pick<
  KeyboardEvent,
  'key' | 'code' | 'metaKey' | 'ctrlKey' | 'altKey' | 'shiftKey' | 'repeat' | 'preventDefault'
>;

/** Opens the terminal, or closes it when it is open. */
export function handleShortcut(e: Keys, mac: boolean, terminal: { open: boolean; show(): void; close(): void }) {
  // A Hebrew or Cyrillic layout reports its own letter, so there the key's position decides.
  const k = e.key.toLowerCase() === 'k' || (e.code === 'KeyK' && !/^[a-z]$/i.test(e.key));
  const modifier = mac ? e.metaKey && !e.ctrlKey : e.ctrlKey && !e.metaKey;
  if (!k || !modifier || e.altKey || e.shiftKey) return;
  e.preventDefault(); // Ctrl+K is the browser's own search shortcut
  if (e.repeat) return;
  if (terminal.open) terminal.close();
  else terminal.show();
}
