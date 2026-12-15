import { describe, expect, test, vi } from 'vitest';
import { handleShortcut, isMac, shortcut } from './shortcut';

describe('isMac', () => {
  test('is true on macOS and iOS', () => {
    for (const platform of ['MacIntel', 'iPhone', 'iPad', 'iPod']) expect(isMac({ platform })).toBe(true);
  });
  test('is false elsewhere', () => {
    for (const platform of ['Win32', 'Linux x86_64', 'Linux armv8l', '']) expect(isMac({ platform })).toBe(false);
  });
  test('prefers userAgentData, and falls back when it is empty', () => {
    expect(isMac({ userAgentData: { platform: 'macOS' }, platform: '' })).toBe(true);
    expect(isMac({ userAgentData: { platform: 'Windows' }, platform: 'MacIntel' })).toBe(false);
    expect(isMac({ userAgentData: { platform: '' }, platform: 'MacIntel' })).toBe(true);
  });
});

test('shortcut gives the text and the aria-keyshortcuts value of each platform', () => {
  expect(shortcut(true)).toEqual({ text: '(Cmd+K)', keys: 'Meta+K' });
  expect(shortcut(false)).toEqual({ text: '(Ctrl+K)', keys: 'Control+K' });
});

describe('handleShortcut', () => {
  const press = (keys: Partial<KeyboardEvent>, { mac = true, open = false } = {}) => {
    const event = {
      key: 'k', code: 'KeyK', metaKey: false, ctrlKey: false, altKey: false, shiftKey: false, repeat: false,
      ...keys,
      preventDefault: vi.fn(),
    };
    const terminal = { open, show: vi.fn(), close: vi.fn() };
    handleShortcut(event, mac, terminal);
    return [terminal.show, terminal.close, event.preventDefault].map((f) => f.mock.calls.length);
  };
  const OPENS = [1, 0, 1];
  const CLOSES = [0, 1, 1];
  const IGNORED = [0, 0, 0];

  test('Cmd+K opens on a Mac and Ctrl+K does not', () => {
    expect(press({ metaKey: true })).toEqual(OPENS);
    expect(press({ ctrlKey: true })).toEqual(IGNORED);
  });
  test('Ctrl+K opens elsewhere and Meta+K does not', () => {
    expect(press({ ctrlKey: true }, { mac: false })).toEqual(OPENS);
    expect(press({ metaKey: true }, { mac: false })).toEqual(IGNORED);
  });
  test('pressed again, it closes', () => {
    expect(press({ metaKey: true }, { open: true })).toEqual(CLOSES);
    expect(press({ ctrlKey: true }, { mac: false, open: true })).toEqual(CLOSES);
  });
  test('a held key does not flicker, and the browser still does not get it', () => {
    expect(press({ metaKey: true, repeat: true }, { open: true })).toEqual([0, 0, 1]);
  });
  test('leaves a bare k, other keys and extra modifiers alone', () => {
    expect(press({})).toEqual(IGNORED);
    expect(press({ metaKey: true, key: 'j', code: 'KeyJ' })).toEqual(IGNORED);
    expect(press({ metaKey: true, key: 'Enter', code: 'Enter' })).toEqual(IGNORED);
    for (const extra of ['ctrlKey', 'altKey', 'shiftKey']) expect(press({ metaKey: true, [extra]: true })).toEqual(IGNORED);
    expect(press({ ctrlKey: true, metaKey: true }, { mac: false })).toEqual(IGNORED);
  });
  test('works with Caps Lock and on a Hebrew layout, but not on the K position of another Latin layout', () => {
    expect(press({ metaKey: true, key: 'K' })).toEqual(OPENS);
    expect(press({ ctrlKey: true, key: 'ל' }, { mac: false })).toEqual(OPENS);
    expect(press({ ctrlKey: true, key: 't' }, { mac: false })).toEqual(IGNORED); // Dvorak
  });
});
