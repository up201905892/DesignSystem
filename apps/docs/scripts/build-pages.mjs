// Builds the packages and the static Storybook, and leaves the complete site in
// apps/docs/storybook-static/ (with the .nojekyll marker GitHub Pages needs).
import { spawnSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
import process from 'node:process';
import { repoRoot, siteDir } from './pages-config.mjs';

function run(args) {
  const result = spawnSync('pnpm', args, { cwd: repoRoot, stdio: 'inherit' });
  if (result.status !== 0) process.exit(result.status ?? 1);
}

run(['build']);
run(['build:docs']);
writeFileSync(join(siteDir, '.nojekyll'), '');
process.stdout.write(`Site ready in ${siteDir}\n`);
