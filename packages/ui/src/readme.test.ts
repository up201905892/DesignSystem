import { existsSync, readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

const repoRoot = resolve(import.meta.dirname, '../../..');

const readmes = [
  { file: 'README.md', pkg: 'design-system' },
  { file: 'packages/ui/README.md', pkg: '@up201905892/ui' },
  { file: 'packages/tokens/README.md', pkg: '@up201905892/tokens' },
  { file: 'packages/icons/README.md', pkg: '@up201905892/icons' },
] as const;

const read = (file: string) => readFileSync(join(repoRoot, file), 'utf8');

/** Removes fenced code blocks so their content is not parsed as Markdown. */
const withoutCode = (text: string) => text.replace(/```[\s\S]*?```/g, '');

const links = (text: string) =>
  [...withoutCode(text).matchAll(/!?\[([^\]]*)\]\(([^)\s]+)\)/g)].map((m) => ({
    text: m[1] ?? '',
    target: m[2] ?? '',
    isImage: m[0].startsWith('!'),
  }));

describe('README files', () => {
  it.each(readmes)('$file: relative links point to files that exist', ({ file }) => {
    const relative = links(read(file)).filter((l) => !/^([a-z]+:|#)/i.test(l.target));
    for (const link of relative) {
      const path = link.target.split('#')[0] ?? '';
      expect(existsSync(resolve(repoRoot, dirname(file), path)), `${file} -> ${link.target}`).toBe(
        true,
      );
    }
  });

  it.each(readmes)('$file: names its package', ({ file, pkg }) => {
    const text = read(file);
    expect(text).toContain(pkg === 'design-system' ? '@up201905892/ui' : pkg);
  });

  it('the root README lists the three published packages', () => {
    const text = read('README.md');
    for (const name of ['ui', 'tokens', 'icons']) {
      expect(text).toContain(`@up201905892/${name}`);
    }
  });

  it.each(readmes)('$file: has no placeholders', ({ file }) => {
    expect(read(file)).not.toMatch(/\b(TODO|TBD|FIXME|lorem ipsum)\b/i);
  });

  it.each(readmes)('$file: headings do not skip levels', ({ file }) => {
    const levels = [...withoutCode(read(file)).matchAll(/^(#{1,6}) /gm)].map(
      (m) => (m[1] ?? '').length,
    );
    expect(levels[0]).toBe(1);
    expect(levels.filter((l) => l === 1)).toHaveLength(1);
    levels.forEach((level, i) => {
      if (i > 0) expect(level - (levels[i - 1] ?? 0)).toBeLessThanOrEqual(1);
    });
  });

  it.each(readmes)('$file: links are descriptive and images have alt text', ({ file }) => {
    for (const link of links(read(file))) {
      expect(link.text.trim(), link.target).not.toBe('');
      expect(link.text).not.toMatch(/^(click here|here|link|this)$/i);
      if (link.isImage) expect(link.text.trim()).not.toBe('');
    }
  });

  it('the license and credits sections exist where required', () => {
    expect(read('README.md')).toMatch(/^## License$/m);
    expect(read('README.md')).toMatch(/^## Credits$/m);
    expect(read('README.md')).toMatch(/^## How this project is built$/m);
    expect(read('packages/icons/README.md')).toMatch(/^## Credits$/m);
    expect(read('packages/ui/README.md')).toMatch(/^## How to create a component$/m);
    for (const f of readmes.slice(1)) expect(read(f.file)).toMatch(/^## License$/m);
  });
});
