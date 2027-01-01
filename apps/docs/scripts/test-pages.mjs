// Serves the built site under /<repository-name>/ and checks it in Chromium:
// the "Getting started" page appears, a component story renders inside the iframe and
// no network request ends in an error status (404 or worse). Steps: (1) "Getting started",
// (2) a story, (3) the bare iframe URL, (4) the example app, (5) the "Live example" link on
// "Getting started", followed with the mouse and with the keyboard, ending on <base>example/
// in the top window and surviving a reload. Exit code is not 0 on failure.
//
// Environment: PAGES_SERVE_ROOT=1 serves the folder at "/" instead of under the base path
// (used only to prove that the check fails when the base path is wrong).
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import process from 'node:process';
import { chromium } from 'playwright';
import { PORT, readRepository, siteDir } from './pages-config.mjs';
import { startServer } from './preview-pages.mjs';

if (!existsSync(join(siteDir, 'index.html'))) {
  process.stderr.write('No site found. Run "pnpm build:pages" first.\n');
  process.exit(1);
}

const base = `/${readRepository().name}/`;
const server = await startServer(process.env.PAGES_SERVE_ROOT ? '/' : base);
const origin = `http://127.0.0.1:${PORT}`;
const failures = [];
const timeout = 30_000;

const browser = await chromium.launch();
try {
  const page = await browser.newPage();
  page.on('response', (response) => {
    if (response.status() >= 400) failures.push(`${response.status()} ${response.url()}`);
  });
  page.on('requestfailed', (request) => {
    failures.push(`failed ${request.url()} (${request.failure()?.errorText})`);
  });

  // 1. The home page opens the "Getting started" page inside the preview iframe.
  await page.goto(`${origin}${base}?path=/docs/getting-started--docs`, { timeout });
  const docs = page.frameLocator('#storybook-preview-iframe');
  await docs.getByRole('heading', { level: 1, name: 'Getting started' }).waitFor({ timeout });

  // 2. A component story (Button/Primary) renders in the story iframe.
  await page.goto(`${origin}${base}?path=/story/components-button--primary`, { timeout });
  const story = page.frameLocator('#storybook-preview-iframe');
  await story.locator('#storybook-root button').first().waitFor({ timeout });

  // 3. The bare iframe URL also works under the base path.
  await page.goto(`${origin}${base}iframe.html?id=components-button--primary&viewMode=story`, {
    timeout,
  });
  await page.locator('#storybook-root button').first().waitFor({ timeout });

  // 4. The example app opens under <base>example/: "Overview" renders, "Tasks" shows the table
  //    and the theme toggle changes data-theme.
  await page.goto(`${origin}${base}example/`, { timeout });
  await page.getByRole('heading', { level: 1, name: 'Overview' }).waitFor({ timeout });
  await page.getByRole('tab', { name: 'Tasks' }).click();
  await page.getByRole('table').first().waitFor({ timeout });
  const html = page.locator('html');
  const before = await html.getAttribute('data-theme');
  await page.getByRole('button', { name: /Switch to (dark|light) theme/ }).click();
  const after = await html.getAttribute('data-theme');
  if (!after || after === before) failures.push(`theme did not change (${before} -> ${after})`);

  // 5. The "Live example" link on "Getting started" takes the top window to <base>example/,
  //    with a mouse click and with the keyboard, and the app survives a reload (real navigation).
  const target = `${origin}${base}example/`;
  for (const mode of ['click', 'keyboard']) {
    await page.goto(`${origin}${base}?path=/docs/getting-started--docs`, { timeout });
    const link = page
      .frameLocator('#storybook-preview-iframe')
      .getByRole('link', { name: 'Live example' });
    try {
      await link.waitFor({ timeout: 10_000 });
    } catch {
      failures.push(`live example (${mode}): link "Live example" not found (${page.url()})`);
      continue;
    }
    if (mode === 'click') await link.click();
    else {
      await link.focus();
      await page.keyboard.press('Enter');
    }
    try {
      await page.waitForURL((url) => url.href === target, { timeout: 10_000 });
    } catch {
      failures.push(`live example (${mode}): top window is at ${page.url()}, expected ${target}`);
      continue;
    }
    const overview = page.getByRole('heading', { level: 1, name: 'Overview' });
    try {
      await overview.waitFor({ timeout: 10_000 });
    } catch {
      failures.push(`live example (${mode}): heading "Overview" not visible at ${page.url()}`);
      continue;
    }
    if (mode === 'click') {
      await page.reload({ timeout });
      try {
        await overview.waitFor({ timeout: 10_000 });
      } catch {
        failures.push(`live example (reload): heading "Overview" not visible at ${page.url()}`);
      }
    }
  }
} catch (error) {
  failures.push(String(error instanceof Error ? error.message.split('\n')[0] : error));
} finally {
  await browser.close();
  server.close();
}

if (failures.length > 0) {
  process.stderr.write(`test:pages failed:\n${[...new Set(failures)].join('\n')}\n`);
  process.exit(1);
}
process.stdout.write(`test:pages passed (${origin}${base})\n`);
