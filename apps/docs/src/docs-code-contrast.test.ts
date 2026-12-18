import { describe, expect, it } from 'vitest';
import css from '../.storybook/docs.css?raw';
import preview from '../.storybook/preview.tsx?raw';
import tokens from '../../../packages/tokens/dist/tokens.css?raw';

/** Background of `<Source dark>` blocks in Storybook 8 (the same in both themes). */
const CODE_BACKGROUND = '#1b1c1d';

/** Background of the Storybook docs page (it does not follow `data-theme`). */
const DOCS_PAGE_BACKGROUND = '#ffffff';

const luminance = (hex: string) => {
  const [r = 0, g = 0, b = 0] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contrast = (a: string, b: string) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return ((hi ?? 0) + 0.05) / ((lo ?? 0) + 0.05);
};

describe('docs code block colours', () => {
  it('is loaded by the Storybook preview', () => {
    expect(preview).toContain("import './docs.css'");
  });

  it('colours comments with a token, not a literal colour', () => {
    expect(css).toMatch(/\.token\.comment[^{]*\{[^}]*color:\s*var\(--ds-color-[\w-]+\)/);
    expect(css.replace(/\/\*[\s\S]*?\*\//g, '')).not.toMatch(/#[0-9a-f]{3,8}\b|rgba?\(/i);
  });

  it('gives comments at least 4.5:1 against the code background', () => {
    const name = /color:\s*var\((--ds-color-[\w-]+)\)/.exec(css)?.[1] ?? '';
    const value = new RegExp(name + ':\\s*(#[0-9a-fA-F]{6})').exec(tokens)?.[1] ?? '';
    expect(value).not.toBe('');
    expect(contrast(value, CODE_BACKGROUND)).toBeGreaterThanOrEqual(4.5);
  });

  it('colours docs links with a token that reaches 4.5:1 against the white docs page', () => {
    const name = /\.sbdocs-a\s*\{[^}]*color:\s*var\((--ds-color-[\w-]+)\)/.exec(css)?.[1] ?? '';
    expect(name).not.toBe('');
    const value = new RegExp(name + ':\\s*(#[0-9a-fA-F]{6})').exec(tokens)?.[1] ?? '';
    expect(value).not.toBe('');
    expect(contrast(value, DOCS_PAGE_BACKGROUND)).toBeGreaterThanOrEqual(4.5);
  });

  it('underlines docs links so they do not rely on colour alone', () => {
    expect(css).toMatch(/\.sbdocs-a\s*\{[^}]*text-decoration:\s*underline/);
  });
});
