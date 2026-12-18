import type { ComponentPropsWithoutRef } from 'react';

/**
 * `table` of the MDX docs pages. A wide table scrolls inside its own region, so the page itself
 * never scrolls horizontally (WCAG 1.4.10). The region is focusable so keyboard users can scroll it
 * (axe rule `scrollable-region-focusable`) and it has a name.
 */
export function ScrollableTable(props: ComponentPropsWithoutRef<'table'>) {
  return (
    // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- scrollable region must be focusable
    <div className="docs-table-scroll" role="region" aria-label="Table" tabIndex={0}>
      <table {...props} />
    </div>
  );
}
