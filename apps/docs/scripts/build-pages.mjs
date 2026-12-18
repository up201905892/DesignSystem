// Builds the packages, the static Storybook and the example app, and leaves the complete site in
// apps/docs/storybook-static/ (Storybook at the root, the example app in example/, plus the
// .nojekyll marker GitHub Pages needs).
import { spawnSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
import process from 'node:process';
import { copyExample } from './copy-example.mjs';
import { repoRoot, siteDir } from './pages-config.mjs';

function run(args) {
  const result = spawnSync('pnpm', args, { cwd: repoRoot, stdio: 'inherit' });
  if (result.status !== 0) process.exit(result.status ?? 1);
}

run(['build']);
run(['build:docs']);
copyExample();
writeFileSync(join(siteDir, '.nojekyll'), '');
process.stdout.write(`Site ready in ${siteDir}\n`);
