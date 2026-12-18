# Design System

An accessible React component library with light and dark themes, built on design tokens and documented in Storybook.

## What is included

- **Components**: React components for forms, feedback and overlays, layout and data (listed below).
- **Design tokens**: colours, spacing, radii, shadows and typography as CSS variables, with a typed JavaScript object.
- **Themes**: a light theme by default and a dark theme, selected with `data-theme="dark"` on the `<html>` element.
- **Icons**: React icon components generated from a subset of Lucide.

Every interactive component works with the keyboard only and has a visible focus indicator.

## Installation

```
pnpm add @up201905892/ui @up201905892/icons
```

`@up201905892/icons` is optional. `react` and `react-dom` (version 18 or 19) are peer dependencies.

## Quick start

Import the stylesheet once, at the root of your application, then use the components.

```tsx
import '@up201905892/ui/styles.css';
import { Button } from '@up201905892/ui';

export function App() {
  return <Button>Save changes</Button>;
}
```

The page [Getting started](./apps/docs/src/getting-started.mdx) covers the dark theme, icons and TypeScript.

## Packages

| Package                                    | Description                                                                |
| ------------------------------------------ | -------------------------------------------------------------------------- |
| [`@up201905892/ui`](./packages/ui)         | React components and the aggregated stylesheet                             |
| [`@up201905892/tokens`](./packages/tokens) | Design tokens as CSS variables for the light and dark themes, and typed JS |
| [`@up201905892/icons`](./packages/icons)   | React icon components generated from a subset of Lucide                    |

The repository also holds two private apps: [`apps/docs`](./apps/docs) (Storybook) and [`apps/example`](./apps/example) (an example application with a form and a data table, started with `pnpm example`).

## Components

| Phase                 | Components                                                                                         |
| --------------------- | -------------------------------------------------------------------------------------------------- |
| Foundations           | `VisuallyHidden`                                                                                   |
| Forms                 | `Button`, `IconButton`, `Field`, `Input`, `Textarea`, `Checkbox`, `RadioGroup`, `Switch`, `Select` |
| Overlays and feedback | `Badge`, `Spinner`, `Skeleton`, `Alert`, `Tooltip`, `Popover`, `Dialog`, `DropdownMenu`, `Toast`   |
| Layout and data       | `Stack`, `Grid`, `Card`, `Tabs`, `Accordion`, `Table`, `Pagination`, `DataTable`                   |

## Development

```
pnpm install
pnpm lint          # ESLint, Stylelint and Prettier
pnpm typecheck     # tsc --noEmit in every package
pnpm test          # Vitest
pnpm test:a11y     # accessibility tests of the stories (Storybook test runner and axe)
pnpm build         # tsup in every package
pnpm storybook     # local documentation
```

Node.js 22 or later and pnpm are required. Publishing is a manual step described in [the publishing guide](./docs/publishing.md).

## Documentation

The Storybook with every component, the guides and the accessibility notes is published at <https://up201905892.github.io/DesignSystem/>. See [GitHub Pages setup](./docs/github-pages.md) for how the site is built and published.

[Live example](https://up201905892.github.io/DesignSystem/example/): a small app built only with these components, published in the same site.

## Accessibility

The target is WCAG 2.1 level AA. The conformance page lists, component by component, the ARIA attributes, keyboard keys and checks: [Accessibility conformance](./apps/docs/src/accessibility.mdx). It states what was verified; it is not an external audit.

## How this project is built

The work follows four phases, each recorded in a file in [`docs/workflow/`](./docs/workflow/):

1. **Planning** ([`01-planeamento.md`](./docs/workflow/01-planeamento.md)): every task has an ID (`DS-001`, `DS-002`, ...) and a state. Only the maintainer approves the plan.
2. **Development** ([`02-desenvolvimento.md`](./docs/workflow/02-desenvolvimento.md)): a task is implemented only if it is planned and its dependencies are done.
3. **Testing** ([`03-testing.md`](./docs/workflow/03-testing.md)): a separate agent verifies every acceptance criterion; a failed task goes back to development.
4. **Concluded** ([`04-concluded.md`](./docs/workflow/04-concluded.md)): a task is closed only after a passing test report.

Four Claude Code agents (planner, developer, tester, finaliser) work in these phases, and a daily cycle on GitHub Actions runs them on the `develop` branch. The rules and the setup of this workflow are in [the workflow kit guide](./docs/workflow-kit.md); the daily summaries are in [`registo-diario.md`](./docs/workflow/registo-diario.md). The records are written in Portuguese and only grow: nothing is deleted.

## License

[MIT](./LICENSE).

## Credits

- [Lucide](https://lucide.dev) for the icons (ISC licence).
- [Radix UI](https://www.radix-ui.com) for the accessible behaviour of the primitives.
