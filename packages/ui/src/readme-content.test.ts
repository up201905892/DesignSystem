import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { pagesUrl, readRepository } from '../../../apps/docs/scripts/pages-config.mjs';

const repoRoot = resolve(import.meta.dirname, '../../..');
const read = (file: string) => readFileSync(join(repoRoot, file), 'utf8');
const json = (file: string) => JSON.parse(read(file)) as Record<string, unknown>;

describe('README content matches the repository (DS-046)', () => {
  const root = read('README.md');

  it.each(['ui', 'tokens', 'icons'])('the %s README uses the real package name', (dir) => {
    const name = json(`packages/${dir}/package.json`).name as string;
    expect(name).toBe(`@up201905892/${dir}`);
    expect(read(`packages/${dir}/README.md`)).toMatch(new RegExp(`^# ${name}$`, 'm'));
    expect(read(`packages/${dir}/README.md`)).toContain(`pnpm add ${name}`);
    expect(root).toContain(`[\`${name}\`](./packages/${dir})`);
  });

  it('every development command in the root README is a real root script', () => {
    const scripts = Object.keys(json('package.json').scripts as Record<string, string>);
    const block = /## Development\s+```\n([\s\S]*?)```/.exec(root)?.[1] ?? '';
    const commands = block
      .split('\n')
      .map((l) => /^pnpm (?!install)([\w:-]+)/.exec(l)?.[1])
      .filter((c): c is string => Boolean(c));
    expect(commands.length).toBeGreaterThanOrEqual(6);
    for (const c of commands) expect(scripts, c).toContain(c);
  });

  it('the component table lists exactly the component folders of the ui package', () => {
    const folders = readdirSync(join(repoRoot, 'packages/ui/src'), { withFileTypes: true })
      .filter(
        (d) => d.isDirectory() && existsSync(join(repoRoot, 'packages/ui/src', d.name, 'index.ts')),
      )
      .map((d) => d.name)
      .filter((n) => n !== 'utils' && n !== 'styles')
      .sort();
    const section = /## Components([\s\S]*?)\n## /.exec(root)?.[1] ?? '';
    const listed = [...section.matchAll(/`([A-Z]\w+)`/g)].map((m) => m[1] ?? '').sort();
    expect(listed).toEqual(folders);
  });

  it('the Accessibility and workflow sections link to existing files', () => {
    const accessibility = /## Accessibility([\s\S]*?)\n## /.exec(root)?.[1] ?? '';
    expect(accessibility).toContain('./apps/docs/src/accessibility.mdx');
    const workflow = /## How this project is built([\s\S]*?)\n## /.exec(root)?.[1] ?? '';
    for (const f of ['01-planeamento', '02-desenvolvimento', '03-testing', '04-concluded']) {
      expect(workflow).toContain(`./docs/workflow/${f}.md`);
      expect(existsSync(join(repoRoot, 'docs/workflow', `${f}.md`))).toBe(true);
    }
    expect(existsSync(join(repoRoot, 'docs/workflow-kit.md'))).toBe(true);
  });

  it('the root README license link and the license file exist, MIT', () => {
    expect(read('LICENSE')).toMatch(/MIT License/i);
  });

  it('no README links to an npm URL (DS-047)', () => {
    for (const f of [
      'README.md',
      'packages/ui/README.md',
      'packages/tokens/README.md',
      'packages/icons/README.md',
    ]) {
      expect(read(f), f).not.toMatch(/npmjs\.com/);
    }
  });

  describe('package READMEs link to the published Storybook (DS-063)', () => {
    const base = pagesUrl(readRepository());

    it.each(['ui', 'tokens', 'icons'])('the %s README links to the Pages URL only', (dir) => {
      const text = read(`packages/${dir}/README.md`);
      expect(text).toContain(`](${base}`);
      const urls = [...text.matchAll(/https?:\/\/[^\s)]*github\.io\/[^\s)]*/g)].map((m) => m[0]);
      for (const url of urls) expect(url.startsWith(base), url).toBe(true);
      for (const banned of ['pnpm storybook', 'localhost', 'apps/', '.mdx']) {
        expect(text, banned).not.toContain(banned);
      }
    });
  });
});
