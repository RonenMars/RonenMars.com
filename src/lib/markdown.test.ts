import { createSatteriMarkdownProcessor } from '@astrojs/markdown-satteri';
import { describe, expect, it } from 'vitest';
import { callouts } from './callouts';
import { shikiConfig } from './code-blocks';

const render = async (md: string) =>
  (await (await createSatteriMarkdownProcessor({ shikiConfig, hastPlugins: [callouts] })).render(md)).code;

describe('code blocks', () => {
  it('puts the title on the pre', async () => {
    expect(await render('```ts title="src/foo.ts"\nconst a = 1;\n```')).toContain('data-title="src/foo.ts"');
  });
  it('accepts single quotes and a highlight meta beside the title', async () => {
    const html = await render("```ts title='a.ts' {1}\nconst a = 1;\n```");
    expect(html).toContain('data-title="a.ts"');
    expect(html).toContain('line highlighted');
  });
  it('has no title without the meta', async () => {
    expect(await render('```ts\nconst a = 1;\n```')).not.toContain('data-title');
  });
  it('highlights by notation and by meta, and strips the notation', async () => {
    const byNotation = await render('```ts\nconst a = 1; // [!code highlight]\nconst b = 2;\n```');
    expect(byNotation).toContain('highlighted');
    expect(byNotation).not.toContain('[!code');
    const byMeta = await render('```ts {2}\nconst a = 1;\nconst b = 2;\n```');
    expect(byMeta.match(/class="line highlighted"/g)).toHaveLength(1);
  });
  it('marks diff lines and strips the markers', async () => {
    const html = await render('```ts\nconst a = 1; // [!code --]\nconst a = 2; // [!code ++]\n```');
    expect(html).toContain('diff remove');
    expect(html).toContain('diff add');
    expect(html).not.toContain('[!code');
  });
});

describe('callouts', () => {
  it.each([['NOTE', 'Note'], ['TIP', 'Tip'], ['WARNING', 'Warning']])('renders %s with a text label', async (kind, label) => {
    const html = await render(`> [!${kind}]\n> Mind the **gap**.\n>\n> Second paragraph.`);
    expect(html).toContain(`<aside class="callout callout-${kind.toLowerCase()}" role="note">`);
    expect(html).toContain(`<p class="callout-title">${label}</p>`);
    expect(html).toContain('Mind the <strong>gap</strong>.');
    expect(html).toContain('Second paragraph.');
    expect(html).not.toContain('[!');
    expect(html).not.toContain('<blockquote');
  });
  it('accepts the marker on its own line and in lower case', async () => {
    const html = await render('> [!tip]\n>\n> Body.');
    expect(html).toContain('callout-tip');
    expect(html).toContain('Body.');
  });
  it('leaves a plain blockquote and an unknown marker alone', async () => {
    expect(await render('> A quote.')).toContain('<blockquote>');
    expect(await render('> [!DANGER]\n> x')).toContain('<blockquote>');
  });
});
