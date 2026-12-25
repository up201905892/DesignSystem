// Audits the standalone MDX pages of the built Storybook (storybook-static/) at 320px and 1280px:
//  1. axe (wcag2a, wcag2aa, wcag21a, wcag21aa) on the whole page;
//  2. the page does not scroll horizontally (scrollWidth <= window width, WCAG 1.4.10);
//  3. every element reached with Tab shows a focus indicator (outline or box-shadow).
// The pages come from index.json (entries of type "docs" with the "unattached-mdx" tag), so the
// list is not written by hand. Run "pnpm build:docs" first. Exit code is not 0 on failure.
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
const pages = Object.values(index.entries).filter(
  (entry) => entry.type === 'docs' && entry.tags?.includes('unattached-mdx'),
);
if (pages.length === 0) {
  process.stderr.write('index.json has no standalone MDX page.\n');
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
  };
}

const failures = [];
const server = await startServer('/', { port: PORT });
const browser = await chromium.launch();
try {
  for (const width of WIDTHS) {
    const context = await browser.newContext({ viewport: { width, height: 800 } });
    for (const entry of pages) {
      const where = `${entry.id} @${width}px`;
      const page = await context.newPage();
      await page.goto(`http://127.0.0.1:${PORT}/iframe.html?id=${entry.id}&viewMode=docs`, {
        timeout,
      });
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
      await page.waitForLoadState('networkidle');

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

      // 3. focus indicator on every element reached with Tab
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
        if (!focus.visible) failures.push(`${where} focus: no indicator on ${name} (Tab ${i + 1})`);
      }
      await page.close();
    }
    await context.close();
  }
} catch (error) {
  failures.push(String(error instanceof Error ? error.message.split('\n')[0] : error));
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
