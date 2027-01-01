import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import docsPage from '../.storybook/DocsPage.tsx?raw';
import { fenceJsxExamples } from '../.storybook/description';
import preview from '../.storybook/preview.tsx?raw';
import { ScrollRegion } from '../.storybook/ScrollableTable';
import auditScript from '../scripts/test-a11y-docs.mjs?raw';
import selectStories from '../../../packages/ui/src/Select/Select.stories.tsx?raw';

/** Code without comments, so a word in an explanation does not count as use. */
const code = (source: string) =>
  source.replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '');

describe('docs page of the components', () => {
  it('is the page of every story file (parameters.docs.page in preview)', () => {
    expect(code(preview)).toMatch(/docs:\s*\{\s*page:\s*DocsPage\b/);
  });

  it('shows the props with ArgTypes (read only) and not with the editable Controls', () => {
    const source = code(docsPage);
    expect(source).toContain('<ArgTypes');
    expect(source).not.toMatch(/<Controls\b/);
    expect(source).not.toMatch(/\bControls\b/);
  });

  it('keeps the description, the primary story and the other stories of the default page', () => {
    const source = code(docsPage);
    for (const block of ['Title', 'Subtitle', 'Primary', 'Stories']) {
      expect(source).toContain(`<${block} />`);
    }
    expect(source).toContain('<Description');
  });

  it('puts the table of props in a named, focusable region', () => {
    expect(code(docsPage)).toMatch(/<ScrollRegion regionLabel="[^"]+">\s*<ArgTypes/);
    const html = renderToStaticMarkup(
      createElement(ScrollRegion, { regionLabel: 'Props' }, createElement('table')),
    );
    expect(html).toContain('role="region"');
    expect(html).toContain('aria-label="Props"');
    expect(html).toContain('tabindex="0"');
  });
});

describe('docs themes', () => {
  it('does not let a story with its own theme change the theme of the whole docs page', () => {
    const source = code(preview);
    expect(source).toMatch(/viewMode === 'docs'/);
    expect(source).toMatch(/<div\s+data-theme=\{forced\}/);
  });
});

describe('fenceJsxExamples', () => {
  it('turns lines of JSX into a code block', () => {
    const text =
      'A button.\n\n<Button variant="secondary">Add</Button>\n<Button asChild><a href="/">Docs</a></Button>\n\nMore text.';
    expect(fenceJsxExamples(text)).toBe(
      'A button.\n\n```tsx\n<Button variant="secondary">Add</Button>\n<Button asChild><a href="/">Docs</a></Button>\n```\n\nMore text.',
    );
  });

  it('closes a block that ends the text', () => {
    expect(fenceJsxExamples('<IconButton aria-label="Close" />')).toBe(
      '```tsx\n<IconButton aria-label="Close" />\n```',
    );
  });

  it('leaves text and existing code blocks as they are', () => {
    const text = 'Use `<Button>` for actions.\n\n```tsx\n<Button>Save</Button>\n```\n';
    expect(fenceJsxExamples(text)).toBe(text);
  });
});

describe('pnpm test:a11y:docs', () => {
  it('audits every docs page of index.json, not a hand-written list', () => {
    const source = code(auditScript);
    expect(source).toContain("entry.type === 'docs'");
    expect(source).not.toContain('unattached-mdx');
    expect(source).toMatch(/const WIDTHS = \[320, 1280\]/);
  });

  it('has no list of exceptions: every violation of a docs page fails the audit', () => {
    expect(code(auditScript)).not.toMatch(/exception|known limitation/i);
  });
});

describe('stories that open an overlay on load', () => {
  it('start with the Select list closed in the docs page', () => {
    expect(selectStories).toContain("const openOnLoad = (viewMode: string) => viewMode !== 'docs'");
    expect(code(selectStories)).not.toMatch(/<Select [^>]*\bdefaultOpen[ >]/);
  });
});
