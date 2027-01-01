// Audits the docs pages of the built Storybook (storybook-static/) at 320px and 1280px: the standalone
// MDX pages (DS-064) and the pages generated for each component and for the icons (DS-065):
//  1. axe (wcag2a, wcag2aa, wcag21a, wcag21aa) on the whole page;
//  2. the page does not scroll horizontally (scrollWidth <= window width, WCAG 1.4.10);
//  3. every element reached with Tab shows a focus indicator (outline or box-shadow).
// The pages come from index.json (every entry of type "docs"), so the list is not written by hand.
// Run "pnpm build:docs" first. Exit code is not 0 on failure.
/* global document, getComputedStyle, HTMLElement -- used in functions that run inside the page */
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import process from 'node:process';
import { getViolations, injectAxe } from 'axe-playwright';
import { chromium } from 'playwright';
import { siteDir } from './pages-config.mjs';
import { startServer } from './preview-pages.mjs';

const PORT = Number(process.env.A11Y_DOCS_PORT ?? 6009);
const WIDTHS = [320, 1280];
const TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'];
const MAX_TABS = 200;
const timeout = 30_000;

if (!existsSync(join(siteDir, 'index.json'))) {
  process.stderr.write('No Storybook build found. Run "pnpm build:docs" first.\n');
  process.exit(1);
}

const index = JSON.parse(readFileSync(join(siteDir, 'index.json'), 'utf8'));
// A11Y_DOCS_ONLY=<text> limits the run to the pages whose id contains the text (to repeat one page).
const only = process.env.A11Y_DOCS_ONLY ?? '';
const pages = Object.values(index.entries).filter(
  (entry) => entry.type === 'docs' && entry.id.includes(only),
);
if (pages.length === 0) {
  process.stderr.write('index.json has no docs page.\n');
  process.exit(1);
}

/** Runs in the page: describes the element with focus and whether it shows a focus indicator. */
function describeFocus() {
  const el = document.activeElement;
  if (!el || el === document.body || el === document.documentElement) return null;
  const style = getComputedStyle(el);
  const outline = style.outlineStyle !== 'none' && parseFloat(style.outlineWidth) > 0;
  const shadow = style.boxShadow !== 'none';
  const id = el.id ? `#${el.id}` : '';
  const classes = [...el.classList]
    .slice(0, 2)
    .map((name) => `.${name}`)
    .join('');
  const label = (el.getAttribute('aria-label') ?? el.textContent ?? '').trim().slice(0, 30);
  return {
    selector: `${el.tagName.toLowerCase()}${id}${classes}`,
    label,
    // The "Copy" buttons of the code blocks have a thin inset shadow from Storybook, too faint to
    // count (and it is why axe cannot see the problem): for them only a real outline is accepted.
    visible: outline || (shadow && !el.closest('.docblock-source')),
    // Content of an overlay that a story opens on load (menu, popover, dialog): it takes the focus
    // and shows it as its own pattern (highlighted item, ring on the wrapper of the input). The
    // stories are audited one by one, with the focus, by "pnpm test:a11y".
    overlay: Boolean(
      el.closest(
        '[data-radix-popper-content-wrapper], [data-radix-focus-guard], [role="dialog"], [role="menu"]',
      ),
    ),
  };
}

const failures = [];

/** Opens a docs page at the given width and runs the three checks, adding to `failures`. */
async function auditPage(page, entry, width, where) {
  await page.goto(`http://127.0.0.1:${PORT}/iframe.html?id=${entry.id}&viewMode=docs`, { timeout });
  await page.locator('.sbdocs-content').waitFor({ timeout });
  await page.evaluate(() => document.fonts.ready);
  // Code blocks load their syntax highlighter lazily: wait until each one has its "Copy" button.
  await page.waitForFunction(
    () =>
      [...document.querySelectorAll('.docblock-source')].every((block) =>
        block.querySelector('button'),
      ),
    undefined,
    { timeout },
  );
  await page.waitForLoadState('networkidle', { timeout });

  // The overlays that stories open on load fade in: axe must not read colours half way through.
  await page.waitForFunction(
    () =>
      document
        .getAnimations()
        .every(
          (animation) =>
            animation.playState !== 'running' ||
            animation.effect?.getComputedTiming().iterations === Infinity,
        ),
    undefined,
    { timeout },
  );

  // The frame of each story (Storybook "zoom" wrapper) takes its size after the story has rendered:
  // wait until the height of the page is the same in three samples, 150ms apart.
  let stable = 0;
  let last = -1;
  for (let i = 0; i < 50 && stable < 3; i += 1) {
    const height = await page.evaluate(() => document.documentElement.scrollHeight);
    stable = height === last ? stable + 1 : 0;
    last = height;
    await page.waitForTimeout(150);
  }

  // 1. axe
  await injectAxe(page);
  const violations = await getViolations(page, undefined, {
    runOnly: { type: 'tag', values: TAGS },
  });
  for (const violation of violations) {
    for (const node of violation.nodes) {
      failures.push(`${where} axe ${violation.id}: ${node.target.join(' ')}`);
    }
  }

  // 2. reflow
  const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
  if (scrollWidth > width) {
    failures.push(`${where} reflow: scrollWidth ${scrollWidth} > ${width}`);
  }

  // 3. focus indicator on every element of the page reached with Tab
  await page.evaluate(() => {
    if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
  });
  const seen = new Set();
  for (let i = 0; i < MAX_TABS; i += 1) {
    await page.keyboard.press('Tab');
    const focus = await page.evaluate(describeFocus);
    if (!focus) break; // focus left the document
    const name = `${focus.selector} "${focus.label}"`;
    if (seen.has(name)) break; // focus went round the page
    seen.add(name);
    if (!focus.visible && !focus.overlay) {
      failures.push(`${where} focus: no indicator on ${name} (Tab ${i + 1})`);
    }
  }
}

const server = await startServer('/', { port: PORT });
const browser = await chromium.launch();
try {
  for (const width of WIDTHS) {
    const context = await browser.newContext({ viewport: { width, height: 800 } });
    for (const entry of pages) {
      const where = `${entry.id} @${width}px`;
      const page = await context.newPage();
      try {
        await auditPage(page, entry, width, where);
      } catch (error) {
        const message = error instanceof Error ? error.message.split('\n')[0] : String(error);
        failures.push(`${where} error: ${message}`);
      }
      await page.close();
    }
    await context.close();
  }
} finally {
  await browser.close();
  server.close();
}

if (failures.length > 0) {
  process.stderr.write(`test:a11y:docs failed:\n${[...new Set(failures)].join('\n')}\n`);
  process.exit(1);
}
process.stdout.write(
  `test:a11y:docs passed (${pages.length} pages x ${WIDTHS.length} widths: ${pages
    .map((p) => p.id)
    .join(', ')})\n`,
);
