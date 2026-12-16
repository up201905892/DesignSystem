import type { Meta, StoryObj } from '@storybook/react';
import { expect, userEvent, waitFor, within } from '@storybook/test';
import { ForestThemeDemo } from '../snippets/guides/forest-theme-demo';
import { DarkSection } from '../snippets/guides/section-theme';
import { TeamCard } from '../snippets/guides/team-card';
import { THEME_STORAGE_KEY } from '../snippets/guides/theme';
import { ThemeToggle } from '../snippets/guides/theme-toggle-button';

/** Live versions of the examples in the "Guides/Theming" and "Guides/Styling" pages. */
const meta = {
  title: 'Guides/Examples',
  parameters: { layout: 'padded' },
} satisfies Meta;
export default meta;

type Story = StoryObj<typeof meta>;

/** The theme toggle: works with a click, Enter and Space, changes `data-theme` and saves the choice. */
export const ThemeToggleExample: Story = {
  name: 'Theme toggle',
  parameters: { theme: 'light' },
  render: () => <ThemeToggle />,
  play: async ({ canvasElement }) => {
    const root = document.documentElement;
    window.localStorage.removeItem(THEME_STORAGE_KEY);
    const button = within(canvasElement).getByRole('button', { name: 'Dark theme' });
    await expect(button).toHaveAttribute('aria-pressed', 'false');

    await userEvent.click(button);
    await expect(root.dataset.theme).toBe('dark');
    await expect(window.localStorage.getItem(THEME_STORAGE_KEY)).toBe('dark');
    await waitFor(() => expect(button).toHaveAttribute('aria-pressed', 'true'));

    button.focus();
    await userEvent.keyboard('{Enter}');
    await expect(root.dataset.theme).toBe('light');
    await expect(window.localStorage.getItem(THEME_STORAGE_KEY)).toBe('light');
    await waitFor(() => expect(button).toHaveAttribute('aria-pressed', 'false'));

    await userEvent.keyboard(' ');
    await expect(root.dataset.theme).toBe('dark');
    await expect(window.localStorage.getItem(THEME_STORAGE_KEY)).toBe('dark');
    await waitFor(() => expect(button).toHaveAttribute('aria-pressed', 'true'));

    // Leave nothing behind for the next story.
    window.localStorage.removeItem(THEME_STORAGE_KEY);
    root.dataset.theme = 'light';
  },
};

/** A custom theme, defined only by redefining semantic tokens. */
export const CustomTheme: Story = {
  parameters: { theme: 'light' },
  render: () => <ForestThemeDemo />,
};

/** Only this section is dark; the rest of the page keeps its theme. */
export const ThemeOnlyOnASection: Story = {
  name: 'Theme only on a section',
  parameters: { theme: 'light' },
  render: () => <DarkSection />,
};

/** A component customised with a class and the tokens. */
export const CustomisedCard: Story = {
  parameters: { theme: 'light' },
  render: () => <TeamCard />,
};

/** The same customised card in the dark theme. */
export const CustomisedCardDarkTheme: Story = {
  name: 'Customised card (dark theme)',
  parameters: { theme: 'dark' },
  render: () => <TeamCard />,
};
