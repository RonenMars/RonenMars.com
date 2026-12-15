import type { ShikiConfig } from 'astro';
import type { ShikiTransformer } from 'shiki';
import { transformerMetaHighlight, transformerNotationDiff, transformerNotationHighlight } from '@shikijs/transformers';

// ```ts title="src/foo.ts" -> data-title on the <pre>; BlogLayout shows it in the code bar.
const title: ShikiTransformer = {
  name: 'code-title',
  pre(node) {
    const raw = this.options.meta?.__raw;
    const found = raw && /(?:^|\s)title=(?:"([^"]*)"|'([^']*)')/.exec(raw);
    if (found) node.properties['data-title'] = found[1] ?? found[2];
  },
};

// Dual themes as CSS variables (prose.css picks one per site theme).
// `// [!code highlight]`, `// [!code ++]`, `// [!code --]` and meta `{1,3-4}` come from the transformers.
export const shikiConfig: Partial<ShikiConfig> = {
  themes: { light: 'github-light-high-contrast', dark: 'github-dark' },
  defaultColor: false,
  transformers: [title, transformerNotationHighlight(), transformerNotationDiff(), transformerMetaHighlight()],
};
