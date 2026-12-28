import type { Decorator, Preview } from '@storybook/react';
import { useLayoutEffect } from 'react';
import '../../../packages/ui/src/styles.css';
import './docs.css';
import { DocsPage } from './DocsPage';
import { ScrollableTable } from './ScrollableTable';

type Theme = 'light' | 'dark';

const isTheme = (value: unknown): value is Theme => value === 'light' || value === 'dark';

function ThemeFrame({ theme, children }: { theme: Theme; children: React.ReactNode }) {
  useLayoutEffect(() => {
    const root = document.documentElement;
    const { body } = document;
    root.dataset.theme = theme;
    body.style.backgroundColor = 'var(--ds-color-bg-canvas)';
    body.style.color = 'var(--ds-color-text-default)';
  }, [theme]);
  return <>{children}</>;
}

/**
 * In a docs page all the stories share one document, so a story with its own theme must not change
 * the theme of the page (it would colour the text of the other stories for a dark background that is
 * not there: contrast failures, and a result that depends on the order the stories mount). The page
 * keeps the toolbar theme and a story with `parameters.theme` is drawn inside its own themed box.
 */
function DocsThemeFrame({
  theme,
  forced,
  children,
}: {
  theme: Theme;
  forced: Theme | undefined;
  children: React.ReactNode;
}) {
  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);
  if (!forced) return <>{children}</>;
  return (
    <div
      data-theme={forced}
      style={{
        backgroundColor: 'var(--ds-color-bg-canvas)',
        color: 'var(--ds-color-text-default)',
        padding: 'var(--ds-space-4)',
      }}
    >
      {children}
    </div>
  );
}

/** `parameters.theme` of a story wins over the toolbar value (`globals.theme`). */
const withTheme: Decorator = (Story, context) => {
  const forced: unknown = context.parameters.theme;
  const theme: Theme = isTheme(forced)
    ? forced
    : isTheme(context.globals.theme)
      ? context.globals.theme
      : 'light';
  if (context.viewMode === 'docs') {
    const toolbar: Theme = isTheme(context.globals.theme) ? context.globals.theme : 'light';
    return (
      <DocsThemeFrame theme={toolbar} forced={isTheme(forced) ? forced : undefined}>
        <Story />
      </DocsThemeFrame>
    );
  }
  return (
    <ThemeFrame theme={theme}>
      <Story />
    </ThemeFrame>
  );
};

const preview: Preview = {
  decorators: [withTheme],
  globalTypes: {
    theme: {
      description: 'Theme',
      toolbar: {
        title: 'Theme',
        icon: 'circlehollow',
        items: [
          { value: 'light', title: 'light' },
          { value: 'dark', title: 'dark' },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: { theme: 'light' },
  parameters: {
    layout: 'padded',
    docs: { page: DocsPage, components: { table: ScrollableTable } },
    options: {
      storySort: {
        order: ['Getting started', 'Guides', 'Foundations', 'Components', 'Utilities', 'Icons'],
      },
    },
    a11y: {
      options: {
        runOnly: {
          type: 'tag',
          values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'],
        },
      },
    },
  },
};

export default preview;
