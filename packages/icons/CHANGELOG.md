# @up201905892/icons

## 1.0.0

### Major Changes

- Version 1.0.0. The public API (components, props, design tokens and icons) is stable from this release and follows semantic versioning: breaking changes only arrive in a new major version.

### Minor Changes

- 51a7049: First release. A subset of the Lucide icons as React components. Each icon accepts `size` and `title`; without a `title` the icon is decorative and gets `aria-hidden` by default.

### Patch Changes

- f223b83: Fix the TypeScript types for CommonJS consumers: the packages now ship a `.d.cts` file and the `exports` map has separate `types` conditions for `import` and `require`. The `source` condition of `@up201905892/icons` (monorepo only) is no longer in the published `package.json`. The public API does not change.
