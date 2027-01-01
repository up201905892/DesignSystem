import { type ComponentPropsWithoutRef, type ReactNode, useLayoutEffect, useRef } from 'react';

/** The part of an element that `headingName` reads (so it can be tested without a DOM). */
export interface NodeLike {
  tagName: string;
  textContent: string | null;
  previousElementSibling: NodeLike | null;
  parentElement: NodeLike | null;
}

const MAX_LEVELS = 3;

/** Text of the closest `h2` or `h3` before `start` in the page (siblings first, then its parents'). */
export function headingName(start: NodeLike): string | undefined {
  let node: NodeLike | null = start;
  for (let level = 0; node && level < MAX_LEVELS; level += 1) {
    for (
      let sibling = node.previousElementSibling;
      sibling;
      sibling = sibling.previousElementSibling
    ) {
      if (/^H[23]$/i.test(sibling.tagName)) {
        const text = sibling.textContent?.trim();
        if (text) return text;
      }
    }
    node = node.parentElement;
  }
  return undefined;
}

/** Name of a table region: the heading before it, followed by "table". */
export function regionName(heading: string | undefined, fallback = 'Data table'): string {
  return heading ? `${heading} table` : fallback;
}

/**
 * Makes the names of a page's regions unique: when several have the same name, they get " (1)",
 * " (2)"... in page order.
 */
export function uniqueNames(names: readonly string[]): string[] {
  const total = new Map<string, number>();
  for (const name of names) total.set(name, (total.get(name) ?? 0) + 1);
  const seen = new Map<string, number>();
  return names.map((name) => {
    if ((total.get(name) ?? 0) < 2) return name;
    const count = (seen.get(name) ?? 0) + 1;
    seen.set(name, count);
    return `${name} (${count})`;
  });
}

const REGION_CLASS = 'docs-table-scroll';

export interface ScrollRegionProps {
  /** Explicit name of the scrolling region. Without it, the name comes from the heading before it. */
  regionLabel?: string;
  children?: ReactNode;
}

/**
 * Region of a docs page whose content may be wider than the page (a table, the props table of a
 * component). It scrolls inside itself, so the page never scrolls horizontally (WCAG 1.4.10). The
 * region is focusable so keyboard users can scroll it (axe rule `scrollable-region-focusable`) and it
 * has its own name: `regionLabel` if given, otherwise the `h2`/`h3` before it (and never the same name
 * twice on a page).
 */
export function ScrollRegion({ regionLabel, children }: ScrollRegionProps) {
  const ref = useRef<HTMLDivElement>(null);
  const initial = regionLabel ?? regionName(undefined);

  // The heading before the table is only known once the page is in the DOM, so the name is set on the
  // element (React keeps the same `aria-label` value and does not overwrite it).
  useLayoutEffect(() => {
    const region = ref.current;
    if (!region) return;
    const regions = Array.from(
      region.ownerDocument.querySelectorAll<HTMLElement>(`.${REGION_CLASS}`),
    );
    const names = uniqueNames(
      regions.map((item) => item.dataset['label'] ?? regionName(headingName(item))),
    );
    region.setAttribute('aria-label', names[regions.indexOf(region)] ?? initial);
  });

  return (
    <div
      ref={ref}
      className={REGION_CLASS}
      role="region"
      aria-label={initial}
      data-label={regionLabel}
      // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- scrollable region must be focusable
      tabIndex={0}
    >
      {children}
    </div>
  );
}

export interface ScrollableTableProps extends ComponentPropsWithoutRef<'table'> {
  /** Explicit name of the scrolling region. Without it, the name comes from the heading before the table. */
  regionLabel?: string;
}

/** `table` of the MDX docs pages: a wide table scrolls inside its own named, focusable region. */
export function ScrollableTable({ regionLabel, ...props }: ScrollableTableProps) {
  return (
    <ScrollRegion {...(regionLabel === undefined ? {} : { regionLabel })}>
      <table {...props} />
    </ScrollRegion>
  );
}
