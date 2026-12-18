// Copies the built example app (apps/example/dist) into <site>/example/ without touching
// anything else in the site. Plain Node, so it works on Windows and Linux.
import { cpSync, existsSync, mkdirSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { repoRoot, siteDir } from './pages-config.mjs';

export const exampleDist = join(repoRoot, 'apps/example/dist');

/**
 * @param {{ from?: string, to?: string }} options  `to` is the site folder
 */
export function copyExample({ from = exampleDist, to = siteDir } = {}) {
  if (!existsSync(join(from, 'index.html'))) {
    throw new Error(`The example app is not built (${from}). Run "pnpm build" first.`);
  }
  const target = join(to, 'example');
  rmSync(target, { recursive: true, force: true });
  mkdirSync(target, { recursive: true });
  cpSync(from, target, { recursive: true });
  return target;
}
