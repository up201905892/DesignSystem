# @up201905892/icons

React icon components for the design system, generated from a subset of [Lucide](https://lucide.dev).

## Installation

```
pnpm add @up201905892/icons
```

## Usage

```tsx
import { CheckIcon } from '@up201905892/icons';

<CheckIcon />                      {/* decorative: aria-hidden, size 1em */}
<CheckIcon size={20} title="Done" /> {/* exposed as role="img" named "Done" */}
```

Every icon accepts `size` (number or string, default `"1em"`), `title`, `className`, a `ref` to the `<svg>` and any other `<svg>` prop. The stroke is `currentColor`, so icons follow the text colour.

## Adding or regenerating icons

The SVG files live in `svg/` and are copied from `lucide-static` (pinned version). The icon list is in `scripts/generate.mjs`.

```
pnpm --filter @up201905892/icons generate
```

This copies the SVG files, rewrites `src/generated/*` and `src/index.ts` with SVGR, and is idempotent. Never edit the generated files by hand.

## Documentation

The [icon gallery](https://up201905892.github.io/DesignSystem/?path=/docs/icons-icons--docs) in the published Storybook lists every icon with its name, sizes and usage.

## Credits

The icons come from [Lucide](https://lucide.dev), licensed under the ISC licence (some are derived from Feather, MIT). The licence text is in [`LICENSE-LUCIDE`](./LICENSE-LUCIDE).

## License

The package is licensed under MIT, see the `LICENSE` file. The Lucide icons keep their own licence (see "Credits").
