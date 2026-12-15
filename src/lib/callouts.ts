import { defineHastPlugin } from 'satteri';

// GitHub-style alerts: `> [!NOTE]`, `> [!TIP]`, `> [!WARNING]` become
// <aside class="callout callout-note" role="note"> with a visible label, so the kind never rests on colour.
const LABELS: Record<string, string> = { note: 'Note', tip: 'Tip', warning: 'Warning' };
const MARKER = /^\[!(note|tip|warning)\][ \t]*\n?/i;

export const callouts = defineHastPlugin({
  name: 'callouts',
  element: {
    filter: ['blockquote'],
    visit(node, ctx) {
      const first = node.children.find((c) => c.type === 'element');
      const text = first?.type === 'element' && first.tagName === 'p' ? first.children[0] : undefined;
      const found = text?.type === 'text' ? MARKER.exec(text.value) : null;
      if (!first || first.type !== 'element' || text?.type !== 'text' || !found) return;
      const kind = found[1].toLowerCase();
      const rest = text.value.slice(found[0].length);
      const lead = [...(rest ? [{ type: 'text' as const, value: rest }] : []), ...first.children.slice(1)];
      const body = node.children.flatMap((c) => (c === first ? (lead.length ? [{ ...first, children: lead }] : []) : [c]));
      const title = { type: 'element' as const, tagName: 'p', properties: { className: ['callout-title'] }, children: [{ type: 'text' as const, value: LABELS[kind] }] };
      ctx.replaceNode(node, {
        type: 'element',
        tagName: 'aside',
        properties: { className: ['callout', `callout-${kind}`], role: 'note' },
        children: [title, ...body],
      });
    },
  },
});
