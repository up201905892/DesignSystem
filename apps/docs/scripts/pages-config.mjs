// Shared by the GitHub Pages scripts: everything is derived from the `repository` field
// of the root package.json, so no repository name is written by hand.
import { readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import process from 'node:process';

export const repoRoot = resolve(import.meta.dirname, '../../..');
export const siteDir = join(repoRoot, 'apps/docs/storybook-static');
export const PORT = Number(process.env.PAGES_PORT ?? 6008);

/** Extracts the owner and the repository name from a `repository` field. */
export function parseRepository(repository) {
  const url = typeof repository === 'string' ? repository : repository?.url;
  const match = /github\.com[/:]([^/]+)\/([^/]+?)(?:\.git)?\/?$/.exec(url ?? '');
  if (!match) throw new Error('package.json "repository" must point to a github.com repository');
  return { owner: match[1], name: match[2] };
}

export function readRepository() {
  const pkg = JSON.parse(readFileSync(join(repoRoot, 'package.json'), 'utf8'));
  return parseRepository(pkg.repository);
}

/** The URL where GitHub Pages serves the site: https://<owner>.github.io/<name>/ */
export function pagesUrl({ owner, name }) {
  return `https://${owner.toLowerCase()}.github.io/${name}/`;
}
