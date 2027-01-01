import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import css from '../.storybook/docs.css?raw';
import {
  headingName,
  regionName,
  ScrollableTable,
  uniqueNames,
  type NodeLike,
} from '../.storybook/ScrollableTable';
import tokens from '../../../packages/tokens/dist/tokens.css?raw';

/** A page as a list of siblings, in the shape `headingName` reads (the docs page has no DOM here). */
function page(...items: Array<[tag: string, text: string]>): NodeLike[] {
  const parent: NodeLike = {
    tagName: 'DIV',
    textContent: null,
    previousElementSibling: null,
    parentElement: null,
  };
  const nodes: NodeLike[] = [];
  for (const [tagName, textContent] of items) {
    nodes.push({
      tagName,
      textContent,
      previousElementSibling: nodes[nodes.length - 1] ?? null,
      parentElement: parent,
    });
  }
  return nodes;
}

const labelOf = (html: string) => /aria-label="([^"]*)"/.exec(html)?.[1];

describe('ScrollableTable region name', () => {
  it('takes the name of the heading before the table', () => {
    const [, , table] = page(['H2', 'Classes and data attributes'], ['P', 'text'], ['DIV', '']);
    expect(headingName(table as NodeLike)).toBe('Classes and data attributes');
    expect(regionName(headingName(table as NodeLike))).toBe('Classes and data attributes table');
  });

  it('uses the closest h2 or h3, and ignores other headings', () => {
    const [, , , table] = page(
      ['H2', 'Use the tokens'],
      ['H3', 'In CSS'],
      ['H4', 'Detail'],
      ['DIV', ''],
    );
    expect(headingName(table as NodeLike)).toBe('In CSS');
  });

  it('has no name from a page without headings', () => {
    const [, table] = page(['P', 'text'], ['DIV', '']);
    expect(headingName(table as NodeLike)).toBeUndefined();
  });

  it('gives two tables on the same page different names', () => {
    expect(uniqueNames(['Props table', 'Props table', 'Keys table'])).toEqual([
      'Props table (1)',
      'Props table (2)',
      'Keys table',
    ]);
  });

  it('uses the explicit name when there is one', () => {
    const html = renderToStaticMarkup(
      createElement(ScrollableTable, { regionLabel: 'Component conformance' }),
    );
    expect(labelOf(html)).toBe('Component conformance');
  });

  it('is never named "Table"', () => {
    const html = renderToStaticMarkup(createElement(ScrollableTable));
    expect(labelOf(html)).toBeTruthy();
    expect(labelOf(html)?.toLowerCase()).not.toBe('table');
    expect(regionName(undefined).toLowerCase()).not.toBe('table');
    expect(regionName('Components').toLowerCase()).not.toBe('table');
  });

  it('is a focusable region around the table', () => {
    const html = renderToStaticMarkup(createElement(ScrollableTable));
    expect(html).toContain('role="region"');
    expect(html).toContain('tabindex="0"');
    expect(html).toContain('<table');
  });
});

describe('docs.css focus rings', () => {
  const code = css.replace(/\/\*[\s\S]*?\*\//g, '');

  it('shows a focus ring on the buttons of the code blocks with the focus tokens', () => {
    const rule = /\.docblock-source button:focus-visible\s*\{([^}]*)\}/.exec(code)?.[1] ?? '';
    expect(rule).toMatch(/outline:\s*var\(--ds-focus-ring-width\) solid var\(--ds-color-[\w-]+\)/);
    expect(rule).toMatch(/outline-offset:\s*var\(--ds-focus-ring-offset\)/);
  });

  it('writes no outline length by hand', () => {
    for (const [, value] of code.matchAll(/outline(?:-offset|-width)?:\s*([^;]+);/g)) {
      expect(value).not.toMatch(/\d+(\.\d+)?px/);
    }
  });

  it('uses the same ring for the table regions', () => {
    const rule = /\.docs-table-scroll:focus-visible\s*\{([^}]*)\}/.exec(code)?.[1] ?? '';
    expect(rule).toContain('var(--ds-focus-ring-width)');
    expect(rule).toContain('var(--ds-focus-ring-offset)');
  });

  it('defines the focus ring tokens it uses', () => {
    expect(tokens).toContain('--ds-focus-ring-width:');
    expect(tokens).toContain('--ds-focus-ring-offset:');
  });

  it('wraps the lines of the code blocks, so they have nothing to scroll', () => {
    expect(code).toMatch(/\.docblock-source pre div\s*\{[^}]*white-space:\s*pre-wrap/);
  });
});
