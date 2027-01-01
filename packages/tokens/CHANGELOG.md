# @up201905892/tokens

## 1.0.0

### Major Changes

- Version 1.0.0. The public API (components, props, design tokens and icons) is stable from this release and follows semantic versioning: breaking changes only arrive in a new major version.

### Minor Changes

- 51a7049: First release. Design tokens as CSS variables, with a light and a dark theme: colour palette, scales (spacing, radius, type and others), border widths (`--ds-border-width-1`, `--ds-border-width-2`) and the focus ring (`--ds-focus-ring-width`, `--ds-focus-ring-offset`). Stylelint rejects literal lengths in `border` and `outline` declarations.

  Semantic shadow tokens per theme (`--ds-shadow-raised`, `--ds-shadow-floating`, `--ds-shadow-modal`) and `--ds-color-border-raised` make elevation visible in the dark theme (new `shadow.strong.*` primitives); the light theme is unchanged.

  The tokens are also exported as TypeScript values and types.

### Patch Changes

- f223b83: Fix the TypeScript types for CommonJS consumers: the packages now ship a `.d.cts` file and the `exports` map has separate `types` conditions for `import` and `require`. The `source` condition of `@up201905892/icons` (monorepo only) is no longer in the published `package.json`. The public API does not change.
