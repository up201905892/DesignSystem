import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  pagesUrl,
  parseRepository,
  readRepository,
  repoRoot,
  siteDir,
} from '../scripts/pages-config.mjs';

const read = (file: string) => readFileSync(join(repoRoot, file), 'utf8');
const expectedUrl = pagesUrl(readRepository());

describe('GitHub Pages URL', () => {
  it('is computed from the repository field', () => {
    expect(
      pagesUrl(parseRepository({ url: 'git+https://github.com/Some-Owner/My-Repo.git' })),
    ).toBe('https://some-owner.github.io/My-Repo/');
    expect(pagesUrl(parseRepository('git@github.com:owner/repo.git'))).toBe(
      'https://owner.github.io/repo/',
    );
  });

  it('rejects a repository that is not on GitHub', () => {
    expect(() => parseRepository({ url: 'https://example.com/a/b.git' })).toThrow();
  });

  it('is the link in the root README', () => {
    const readme = read('README.md');
    const documentation = readme.split(/^## /m).find((s) => s.startsWith('Documentation'));
    expect(documentation).toBeDefined();
    expect(documentation).toContain(expectedUrl);
  });

  it.each(['ui', 'tokens', 'icons'])('is the homepage of the %s package', (name) => {
    const pkg = JSON.parse(read(`packages/${name}/package.json`)) as { homepage: string };
    expect(pkg.homepage).toBe(expectedUrl);
  });

  it('is written in docs/github-pages.md', () => {
    expect(read('docs/github-pages.md')).toContain(expectedUrl);
  });
});

describe('docs/github-pages.md workflow proposal', () => {
  const doc = read('docs/github-pages.md');

  it.each([
    'branches: [main]',
    'workflow_dispatch',
    'node-version: 22',
    'version: 10',
    'pnpm install --frozen-lockfile',
    'pnpm build:pages',
    'actions/configure-pages',
    'actions/upload-pages-artifact',
    'actions/deploy-pages',
    'path: apps/docs/storybook-static',
    'contents: read',
    'pages: write',
    'id-token: write',
    'concurrency:',
  ])('contains %s', (text) => {
    expect(doc).toContain(text);
  });

  it('says where the maintainer saves the file', () => {
    expect(doc).toContain('.github/workflows/pages.yml');
  });
});

// Needs `pnpm build:pages` first; skipped when the site has not been built.
describe.skipIf(!existsSync(join(siteDir, '.nojekyll')))('built site', () => {
  it.each(['index.html', 'iframe.html', '.nojekyll'])('has %s', (file) => {
    expect(existsSync(join(siteDir, file))).toBe(true);
  });

  it.each(['index.html', 'iframe.html'])('%s has no absolute paths', (file) => {
    const html = readFileSync(join(siteDir, file), 'utf8');
    expect(html).not.toContain('src="/');
    expect(html).not.toContain('href="/');
  });
});
