# @up201905892/tokens

Design tokens of the design system: CSS variables for the light and dark themes, plus a typed JS object.

## Installation

```
pnpm add @up201905892/tokens
```

## Usage

```css
@import '@up201905892/tokens/tokens.css';
@import '@up201905892/tokens/themes.css';
```

```ts
import { tokens } from '@up201905892/tokens';
```

## Themes

The light theme is the default. Set `data-theme="dark"` on the `<html>` element to switch to the dark theme. Components from `@up201905892/ui` read the same variables.

## Documentation

The token pages (colours, scales, themes) are in the Storybook of the repository, under "Foundations". Run `pnpm storybook` from the repository root.

## License

MIT, see the `LICENSE` file in this package.
