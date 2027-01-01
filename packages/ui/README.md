# @up201905892/ui

React components of the design system.

## Installation

```
pnpm add @up201905892/ui react react-dom
```

## Usage

```tsx
import '@up201905892/ui/styles.css';
import { Button } from '@up201905892/ui';

<Button>Save</Button>;
```

Import the stylesheet once, at the root of your application. It contains the tokens for the light and dark themes (set `data-theme="dark"` on `<html>`) and the styles of every component.

## API

Components share one API: `variant`, `size`, `asChild`, `className`, a `ref` to the root element and, where it applies, `value` / `defaultValue`. The props of each component are documented in the [published Storybook](https://up201905892.github.io/DesignSystem/?path=/docs/getting-started--docs). The accessibility behaviour of each component is on the [Accessibility conformance](https://up201905892.github.io/DesignSystem/?path=/docs/accessibility-conformance--docs) page.

## Bundle size

`pnpm build && pnpm size` (from the repository root) measures, with [size-limit](https://github.com/ai/size-limit), what each export of `dist/index.js` costs and exits with a non-zero code if a limit is exceeded.

- **Method.** One entry per runtime export of `src/index.ts` (`import { Button } from './dist/index.js'`), bundled and minified, then gzipped. `react`, `react-dom`, `react/jsx-runtime`, `@radix-ui/*` and `@up201905892/icons` are external: the consumer installs them, so they are not counted.
- **Limits.** 5 kB gzip per export, 15 kB gzip for `dist/styles.css`; the whole library is reported without a limit.
- **Entries.** `.size-limit.mjs` builds the list from `src/index.ts` (`scripts/size-entries.mjs`) and `src/size-limit.test.ts` fails if an export has no entry. A limit is never raised to make a check pass.

## How to create a component

Every component follows the same checklist. `src/VisuallyHidden/` is the reference example.

- **C1 Structure.** Folder `src/<Component>/` with `<Component>.tsx`, `<Component>.test.tsx`, `<Component>.stories.tsx`, `<Component>.css` and `index.ts`. Export the component and its props type in `src/index.ts` and import the `.css` in `src/styles.css`. `src/conventions.test.ts` checks this.
- **C2 Base API.** `forwardRef` to the root DOM element, a `displayName`, the consumer `className` appended to the base class (never replacing it), and native props passed to the root. Use `cx` from `src/utils/cx.ts` and `Slot` from `src/utils/Slot.ts` for `asChild`.
- **C3 Styles.** Only `ds-*` classes and `var(--ds-*)` tokens; variants, sizes and states as `data-*` attributes; no hard-coded colors, spacing, radii, shadows, border widths or focus ring widths and offsets (use `--ds-border-width-*` and `--ds-focus-ring-*`; Stylelint rejects literal lengths in `border*` and `outline*`), no inline styles, no CSS-in-JS.
- **C4 Accessibility.** A unit test with `expectNoA11yViolations` from `test/a11y.ts`; every story passes `pnpm test:a11y`, including `DarkTheme`; contrast and focus visibility in both themes; keyboard patterns follow the WAI-ARIA APG.
- **C5 Stories.** One story per variant and state, plus a `DarkTheme` story, with `tags: ['autodocs']` and prop descriptions in JSDoc.
- **C6 Changeset.** Any task that changes the behaviour of a published package adds a file in `.changeset/` (run `pnpm changeset`). Use `patch` for fixes, `minor` for backwards-compatible additions and `major` for breaking changes. See `.changeset/README.md`.

## License

MIT, see the `LICENSE` file in this package.
