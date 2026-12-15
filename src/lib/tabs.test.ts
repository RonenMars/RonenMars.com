import { expect, test } from 'vitest';
import { tabForKey } from './tabs';

test('arrows move one tab and wrap at both ends', () => {
  expect(tabForKey('ArrowRight', 0, 3)).toBe(1);
  expect(tabForKey('ArrowRight', 2, 3)).toBe(0);
  expect(tabForKey('ArrowLeft', 1, 3)).toBe(0);
  expect(tabForKey('ArrowLeft', 0, 3)).toBe(2);
});

test('Home and End jump to the first and last tab', () => {
  expect(tabForKey('Home', 2, 3)).toBe(0);
  expect(tabForKey('End', 0, 3)).toBe(2);
});

test('other keys are not handled', () => {
  for (const key of ['ArrowUp', 'ArrowDown', 'Tab', 'Enter', ' ']) expect(tabForKey(key, 1, 3)).toBeNull();
});
