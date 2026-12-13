import { describe, expect, test } from 'vitest';
import { complete, createHistory } from './dialog';

describe('complete', () => {
  test('finishes a name only one command starts with', () => {
    expect(complete('who')).toBe('whoami');
    expect(complete('PRO')).toBe('projects');
  });
  test('gives nothing for an empty, ambiguous, finished or unknown line, so Tab moves focus', () => {
    for (const line of ['', 'c', 'whoami', 'deploy', 'open th']) expect(complete(line)).toBeUndefined();
  });
});

describe('createHistory', () => {
  test('walks back and forward, ending on an empty line', () => {
    const history = createHistory();
    history.add('whoami');
    history.add('help');
    expect([history.move(-1), history.move(-1)]).toEqual(['help', 'whoami']);
    expect([history.move(1), history.move(1)]).toEqual(['help', '']);
  });
  test('gives nothing past either end, so a half-typed line stays', () => {
    const history = createHistory();
    expect(history.move(-1)).toBeUndefined();
    history.add('help');
    expect(history.move(1)).toBeUndefined();
    history.move(-1);
    expect(history.move(-1)).toBeUndefined();
  });
  test('skips blank lines and starts from the end again after each command', () => {
    const history = createHistory();
    history.add('whoami');
    history.move(-1);
    history.add('help');
    history.add('  ');
    expect(history.move(-1)).toBe('help');
  });
});
