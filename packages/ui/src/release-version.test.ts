import { existsSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

const repoRoot = resolve(import.meta.dirname, '../../..');
const packages = ['tokens', 'icons', 'ui'] as const;

const dir = (name: string) => join(repoRoot, 'packages', name);
const manifest = (name: string) =>
  JSON.parse(readFileSync(join(dir(name), 'package.json'), 'utf8')) as {
    name: string;
    version: string;
  };

/** Version of the first `## x.y.z` heading of a changelog. */
const firstChangelogVersion = (name: string): string | undefined =>
  /^## (\S+)\s*$/m.exec(readFileSync(join(dir(name), 'CHANGELOG.md'), 'utf8'))?.[1];

describe('release version', () => {
  it('the three published packages share the same version', () => {
    const versions = new Set(packages.map((p) => manifest(p).version));
    expect([...versions]).toHaveLength(1);
    expect(versions.has('1.0.0')).toBe(true);
  });

  it.each(packages)('the first CHANGELOG.md entry of %s is the package version', (name) => {
    expect(existsSync(join(dir(name), 'CHANGELOG.md'))).toBe(true);
    expect(firstChangelogVersion(name)).toBe(manifest(name).version);
  });
});
