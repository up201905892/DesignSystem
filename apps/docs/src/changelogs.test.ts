import { describe, expect, it } from 'vitest';
import tokensChangelog from '../../../packages/tokens/CHANGELOG.md?raw';
import iconsChangelog from '../../../packages/icons/CHANGELOG.md?raw';
import tokensPackage from '../../../packages/tokens/package.json';
import iconsPackage from '../../../packages/icons/package.json';
import uiIndex from '../../../packages/ui/src/index.ts?raw';

/** Names exported as values (not types) by `packages/ui/src/index.ts`. */
function uiExports(source: string): string[] {
  const names: string[] = [];
  for (const match of source.matchAll(/export\s*\{([^}]*)\}\s*from/g)) {
    // `export type {` does not match: `type` sits between `export` and `{`.
    for (const part of (match[1] ?? '').split(',')) {
      const name = part
        .trim()
        .split(/\s+as\s+/)
        .pop();
      if (name) names.push(name);
    }
  }
  return names;
}

/** The text of the "## <version>" section, up to the next "## " heading. */
function versionSection(changelog: string, version: string): string | undefined {
  const start = changelog.indexOf(`\n## ${version}\n`);
  if (start === -1) return undefined;
  const rest = changelog.slice(start + 1);
  const next = rest.indexOf('\n## ', 1);
  return next === -1 ? rest : rest.slice(0, next);
}

const componentProps = ['sideOffset', 'focusableWhenDisabled', 'colSpan'];
const exported = uiExports(uiIndex);

const packages = [
  { name: 'tokens', changelog: tokensChangelog, version: tokensPackage.version },
  { name: 'icons', changelog: iconsChangelog, version: iconsPackage.version },
];

describe('ui exports list', () => {
  it('is read from the index', () => {
    expect(exported).toContain('Button');
    expect(exported).toContain('Accordion');
    expect(exported.length).toBeGreaterThan(20);
  });
});

describe.each(packages)('CHANGELOG of $name', ({ changelog, version }) => {
  it('has the 1.0.0 version matching package.json', () => {
    expect(version).toBe('1.0.0');
    expect(versionSection(changelog, '1.0.0')).toBeDefined();
  });

  it('keeps the standard sections of 1.0.0', () => {
    const section = versionSection(changelog, '1.0.0') ?? '';
    expect(section).toContain('### Major Changes');
    expect(section).toContain('### Minor Changes');
    expect(section).toContain('### Patch Changes');
  });

  it('does not name any ui component or component prop in 1.0.0', () => {
    const section = versionSection(changelog, '1.0.0') ?? '';
    const found = [...exported, ...componentProps].filter((name) =>
      new RegExp(`(^|[^A-Za-z0-9_])${name}([^A-Za-z0-9_]|$)`).test(section),
    );
    expect(found).toEqual([]);
  });
});
