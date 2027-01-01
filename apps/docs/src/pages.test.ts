import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { copyExample } from '../scripts/copy-example.mjs';
import { startServer } from '../scripts/preview-pages.mjs';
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

describe('example app URL', () => {
  const exampleUrl = `${expectedUrl}example/`;

  it('is the "Live example" link in the Documentation section of the root README', () => {
    const documentation = read('README.md')
      .split(/^## /m)
      .find((s) => s.startsWith('Documentation'));
    expect(documentation).toContain(`[Live example](${exampleUrl})`);
  });

  it('is written in docs/github-pages.md, which says the workflow does not change', () => {
    const doc = read('docs/github-pages.md');
    expect(doc).toContain(exampleUrl);
    expect(doc).toContain('does not change');
  });

  it('is linked from "Getting started" with a relative link', () => {
    expect(read('apps/docs/src/getting-started.mdx')).toContain('href="./example/"');
  });

  it('opens from "Getting started" in the top window, outside the Storybook manager', () => {
    // A Markdown link is intercepted by the manager, which pushes /example/ (without the base path) to the top window.
    const link = read('apps/docs/src/getting-started.mdx').match(
      /<a [^>]*href="\.\/example\/"[^>]*>/,
    );
    expect(link?.[0]).toContain('target="_top"');
  });

  it('is built with a relative base', () => {
    expect(read('apps/example/vite.config.ts')).toMatch(/base:\s*'\.\/'/);
  });
});

describe('copyExample', () => {
  it('copies the app to <site>/example/ and leaves the rest of the site alone', () => {
    const dir = mkdtempSync(join(tmpdir(), 'pages-'));
    try {
      const from = join(dir, 'dist');
      const to = join(dir, 'site');
      mkdirSync(join(from, 'assets'), { recursive: true });
      mkdirSync(join(to, 'example'), { recursive: true });
      writeFileSync(join(from, 'index.html'), 'app');
      writeFileSync(join(from, 'assets', 'a.js'), 'js');
      writeFileSync(join(to, 'index.html'), 'storybook');
      writeFileSync(join(to, 'example', 'stale.txt'), 'old');
      copyExample({ from, to });
      expect(readFileSync(join(to, 'example', 'index.html'), 'utf8')).toBe('app');
      expect(existsSync(join(to, 'example', 'assets', 'a.js'))).toBe(true);
      expect(existsSync(join(to, 'example', 'stale.txt'))).toBe(false);
      expect(readFileSync(join(to, 'index.html'), 'utf8')).toBe('storybook');
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });

  it('fails when the app is not built', () => {
    expect(() => copyExample({ from: join(repoRoot, 'does-not-exist') })).toThrow(/not built/);
  });
});

describe.skipIf(!existsSync(join(siteDir, 'example', 'index.html')))('built example', () => {
  it('has no absolute paths and the Storybook is still at the root', () => {
    const html = readFileSync(join(siteDir, 'example', 'index.html'), 'utf8');
    expect(html).not.toContain('src="/');
    expect(html).not.toContain('href="/');
    expect(existsSync(join(siteDir, 'index.html'))).toBe(true);
    expect(existsSync(join(siteDir, 'iframe.html'))).toBe(true);
  });
});

// Needs `pnpm build:docs` first; skipped when the site has not been built (DS-063).
describe.skipIf(!existsSync(join(siteDir, 'index.json')))('package README links', () => {
  const ids = new Set(
    Object.keys(
      (JSON.parse(readFileSync(join(siteDir, 'index.json'), 'utf8')) as { entries: object })
        .entries,
    ),
  );

  it.each(['ui', 'tokens', 'icons'])(
    'the %s README uses ids that exist in the Storybook',
    (dir) => {
      const text = read(`packages/${dir}/README.md`);
      const used = [...text.matchAll(/\?path=\/(?:docs|story)\/([\w-]+)/g)].map((m) => m[1] ?? '');
      expect(used.length).toBeGreaterThan(0);
      for (const id of used) expect(ids.has(id), id).toBe(true);
    },
  );
});

describe('preview server folder redirects', () => {
  it('redirects a folder without the trailing slash, like GitHub Pages', async () => {
    const root = mkdtempSync(join(tmpdir(), 'pages-redirect-'));
    mkdirSync(join(root, 'sub'));
    writeFileSync(join(root, 'sub', 'index.html'), '<h1>sub</h1>');
    writeFileSync(join(root, 'index.html'), '<h1>root</h1>');
    const base = '/repo/';
    const port = 6100 + Math.floor(Math.random() * 800);
    const server = await startServer(base, { root, port });
    const get = (path: string) => fetch(`http://127.0.0.1:${port}${path}`, { redirect: 'manual' });
    try {
      const folder = await get(`${base}sub`);
      expect(folder.status).toBe(301);
      expect(folder.headers.get('location')).toBe(`${base}sub/`);

      const withQuery = await get(`${base}sub?x=1`);
      expect(withQuery.status).toBe(301);
      expect(withQuery.headers.get('location')).toBe(`${base}sub/?x=1`);

      expect((await get(`${base}sub/`)).status).toBe(200);
      expect((await get(`${base}sub/index.html`)).status).toBe(200);

      const bare = await get('/repo');
      expect(bare.status).toBe(301);
      expect(bare.headers.get('location')).toBe(base);
    } finally {
      server.close();
      rmSync(root, { recursive: true, force: true });
    }
  });
});
