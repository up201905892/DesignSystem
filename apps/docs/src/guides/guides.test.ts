import { describe, expect, it } from 'vitest';
import tokensCss from '../../../../packages/tokens/dist/tokens.css?raw';
import docsCss from '../../.storybook/docs.css?raw';
import forestCss from '../snippets/guides/forest-theme.css?raw';
import teamCardCss from '../snippets/guides/team-card.css?raw';
import themeInitSource from '../snippets/guides/theme-init.ts?raw';
import toggleSource from '../snippets/guides/theme-toggle-button.tsx?raw';
import {
  THEME_STORAGE_KEY,
  readStoredTheme,
  resolveTheme,
  setTheme,
  toggleTheme,
} from '../snippets/guides/theme';
import gettingStarted from '../getting-started.mdx?raw';
import styling from './styling.mdx?raw';
import theming from './theming.mdx?raw';

const snippets = Object.keys(import.meta.glob('../snippets/guides/*.{ts,tsx,css}')).map((path) =>
  path.replace('../snippets/guides/', ''),
);
const pages = { theming, styling };

const fakeStorage = (initial: Record<string, string> = {}) => {
  const data = { ...initial };
  return {
    data,
    getItem: (key: string) => data[key] ?? null,
    setItem: (key: string, value: string) => {
      data[key] = value;
    },
  };
};
const fakeRoot = (theme?: string) => ({ dataset: theme ? { theme } : {} });

describe('theme helpers of the Theming guide', () => {
  it('toggles data-theme on the root element and saves the choice (what a click does)', () => {
    const root = fakeRoot('light');
    const storage = fakeStorage();
    expect(toggleTheme(root, storage, false)).toBe('dark');
    expect(root.dataset.theme).toBe('dark');
    expect(storage.data[THEME_STORAGE_KEY]).toBe('dark');
    expect(toggleTheme(root, storage, false)).toBe('light');
    expect(root.dataset.theme).toBe('light');
    expect(storage.data[THEME_STORAGE_KEY]).toBe('light');
  });

  it('starts from the operating system theme when there is no data-theme', () => {
    expect(resolveTheme(fakeRoot(), true)).toBe('dark');
    expect(resolveTheme(fakeRoot(), false)).toBe('light');
    const root = fakeRoot();
    expect(toggleTheme(root, fakeStorage(), true)).toBe('light');
    expect(toggleTheme(fakeRoot(), fakeStorage(), false)).toBe('dark');
  });

  it('ignores a data-theme that is not a built-in theme', () => {
    expect(resolveTheme(fakeRoot('forest'), true)).toBe('dark');
  });

  it('reads only valid saved values', () => {
    expect(readStoredTheme(fakeStorage({ [THEME_STORAGE_KEY]: 'dark' }))).toBe('dark');
    expect(readStoredTheme(fakeStorage({ [THEME_STORAGE_KEY]: 'blue' }))).toBeNull();
    expect(readStoredTheme(fakeStorage())).toBeNull();
  });

  it('still changes the theme when storage is blocked', () => {
    const blocked = {
      getItem: () => {
        throw new Error('blocked');
      },
      setItem: () => {
        throw new Error('blocked');
      },
    };
    const root = fakeRoot('light');
    expect(() => setTheme('dark', root, blocked)).not.toThrow();
    expect(root.dataset.theme).toBe('dark');
    expect(readStoredTheme(blocked)).toBeNull();
  });
});

describe('theme toggle button', () => {
  it('has a fixed accessible name, aria-pressed, and calls the helper on click', () => {
    expect(toggleSource).toContain('aria-label="Dark theme"');
    expect(toggleSource).toContain("aria-pressed={theme === 'dark'}");
    expect(toggleSource).toMatch(
      /onClick=\{[\s\S]*toggleTheme\(\s*document\.documentElement,\s*window\.localStorage/,
    );
    expect(toggleSource).toContain('IconButton');
  });

  it('is a real button, so Enter and Space work (no key handlers, no div)', () => {
    expect(toggleSource).not.toMatch(/onKey(Down|Up|Press)|role="button"|<div/);
  });
});

describe('inline script against the flash of the wrong theme', () => {
  it('uses the same storage key as the helpers', () => {
    expect(themeInitSource).toContain(`'${THEME_STORAGE_KEY}'`);
  });

  it('only sets valid themes and survives blocked storage', () => {
    expect(themeInitSource).toContain("saved === 'light' || saved === 'dark'");
    expect(themeInitSource).toMatch(/try \{[\s\S]*\} catch/);
  });
});

describe('custom theme "forest"', () => {
  const primitives = new Map(
    [...tokensCss.matchAll(/(--ds-color-[\w-]+):\s*(#[0-9a-fA-F]{6});/g)].map((m) => [
      m[1] ?? '',
      m[2] ?? '',
    ]),
  );
  const body = forestCss.replace(/\/\*[\s\S]*?\*\//g, '');
  const declarations = new Map(
    [...body.matchAll(/(--ds-color-[\w-]+):\s*var\((--ds-color-[\w-]+)\);/g)].map((m) => [
      m[1] ?? '',
      m[2] ?? '',
    ]),
  );
  const value = (token: string) => {
    const primitive = declarations.get(token);
    const hex = primitive ? primitives.get(primitive) : undefined;
    if (!hex) throw new Error(`${token} does not resolve to a primitive colour`);
    return hex;
  };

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

  it('has no literal colours: every value is a var() of the palette', () => {
    expect(body).not.toMatch(/#[0-9a-f]{3,8}\b|rgba?\(|hsla?\(/i);
    for (const primitive of declarations.values()) expect(primitives.has(primitive)).toBe(true);
  });

  it('redefines every colour of the built-in light theme', () => {
    const required = [
      ...['success', 'warning', 'danger', 'info'].flatMap((n) =>
        ['default', 'subtle', 'text'].map((k) => `--ds-color-${n}-${k}`),
      ),
      ...['canvas', 'surface', 'subtle', 'inverse'].map((k) => `--ds-color-bg-${k}`),
      ...['default', 'muted', 'disabled', 'on-accent'].map((k) => `--ds-color-text-${k}`),
      ...['default', 'strong', 'raised'].map((k) => `--ds-color-border-${k}`),
      ...['default', 'hover', 'active', 'subtle'].map((k) => `--ds-color-accent-${k}`),
      '--ds-color-focus-ring',
    ];
    for (const token of required) expect(forestCss).toContain(`${token}:`);
  });

  it('covers both <html> and sections with selectors that beat the dark fallback', () => {
    expect(forestCss).toMatch(/:root\[data-theme='forest'\],\s*\[data-theme='forest'\]/);
  });

  it.each([
    ['text on the surface', '--ds-color-text-default', '--ds-color-bg-surface', 4.5],
    ['text on the canvas', '--ds-color-text-default', '--ds-color-bg-canvas', 4.5],
    ['muted text on the surface', '--ds-color-text-muted', '--ds-color-bg-surface', 4.5],
    ['text on accent', '--ds-color-text-on-accent', '--ds-color-accent-default', 4.5],
    ['text on accent (hover)', '--ds-color-text-on-accent', '--ds-color-accent-hover', 4.5],
    ['text on accent (active)', '--ds-color-text-on-accent', '--ds-color-accent-active', 4.5],
    ['success text on subtle', '--ds-color-success-text', '--ds-color-success-subtle', 4.5],
    ['control border on the surface', '--ds-color-border-strong', '--ds-color-bg-surface', 3],
    ['focus ring on the surface', '--ds-color-focus-ring', '--ds-color-bg-surface', 3],
    ['focus ring on the canvas', '--ds-color-focus-ring', '--ds-color-bg-canvas', 3],
  ] as const)('meets WCAG AA: %s', (_name, foreground, background, minimum) => {
    expect(contrast(value(foreground), value(background))).toBeGreaterThanOrEqual(minimum);
  });
});

describe('guide pages', () => {
  it('have snippets', () => {
    expect(snippets.length).toBeGreaterThan(0);
  });

  it.each(snippets.filter((file) => !file.endsWith('-demo.tsx')))(
    'use the snippet %s (shown or rendered)',
    (file) => {
      const base = file.replace(/\.(ts|tsx|css)$/, '');
      const used = Object.values(pages).some((page) => page.includes(`/snippets/guides/${base}.`));
      expect(used).toBe(true);
    },
  );

  it.each(Object.entries(pages))('%s: uses real package names and no placeholders', (_n, page) => {
    expect(page).not.toMatch(/TODO|lorem ipsum|@your-scope|<scope>/i);
    expect(page).toMatch(/@up201905892\//);
  });

  it.each(Object.entries(pages))('%s: has at least one rendered example', (_n, page) => {
    expect(page).toMatch(/^\s*<[A-Z]\w+ \/>$/m);
  });

  it.each(Object.entries(pages))('%s: keeps the heading levels without gaps', (_n, page) => {
    const text = page.replace(/<Source[\s\S]*?\/>/g, '');
    const levels = [...text.matchAll(/^(#{1,6}) /gm)].map((m) => m[1]?.length ?? 0);
    expect(levels[0]).toBe(1);
    levels.reduce((previous, level) => {
      expect(level).toBeLessThanOrEqual(previous + 1);
      return level;
    }, 0);
  });

  it('link to each other and from Getting started', () => {
    expect(theming).toContain('?path=/docs/guides-styling--docs');
    expect(styling).toContain('?path=/docs/guides-theming--docs');
    expect(gettingStarted).toContain('?path=/docs/guides-theming--docs');
    expect(gettingStarted).toContain('?path=/docs/guides-styling--docs');
  });

  it('Theming covers resolution, the toggle, the flash, a custom theme and a section', () => {
    expect(theming).toContain('<Meta title="Guides/Theming" />');
    expect(theming).toContain('[data-theme="dark"]');
    expect(theming).toContain('prefers-color-scheme');
    expect(theming).toContain('localStorage');
    expect(theming).toContain('<head>');
    expect(theming).toContain('themeInitSource');
    expect(theming).toContain('forestThemeSource');
    expect(theming).toContain('<DarkSection />');
  });

  it('Styling covers classes, className, variables, tokens and the public API', () => {
    expect(styling).toContain('<Meta title="Guides/Styling" />');
    expect(styling).toContain('`ds-');
    expect(styling).toContain('`data-*`');
    expect(styling).toContain('className');
    expect(styling).toContain('CSS variables');
    expect(styling).toContain('tokensTypescriptSource');
    expect(styling).toContain('What is public API');
    expect(styling).toContain('without notice');
  });
});

describe('docs page styles for themed examples', () => {
  it('keep the component colour on text inside a themed section', () => {
    expect(docsCss).toMatch(
      /\.sbdocs \[data-theme\] :is\([^)]*\bh3\b[^)]*\bp\b[^)]*\)\s*\{[^}]*color:\s*inherit/,
    );
  });
});

describe('CSS example of the Styling guide', () => {
  it('uses tokens only', () => {
    const body = teamCardCss.replace(/\/\*[\s\S]*?\*\//g, '');
    expect(body).not.toMatch(/#[0-9a-f]{3,8}\b|rgba?\(|\b\d+(\.\d+)?(px|rem|em)\b/i);
    expect(body).toContain('var(--ds-');
  });
});
