// Applies to packages/ui/src/**/*.css (see the "lint" script). Values must come from
// tokens: var(--ds-*). Documented exceptions: 0, currentColor, transparent, inherit
// and percentages. Border and outline widths and offsets use --ds-border-width-*
// and --ds-focus-ring-*, with no literal exception.
const LENGTH_PROPERTIES =
  /^(margin|padding|gap|row-gap|column-gap|border|outline|font-size|box-shadow)/;

export default {
  overrides: [
    {
      // CSS examples of the docs: they show how a consumer styles the library, so their own
      // class names do not use the library's "ds-" prefix. Every other rule still applies.
      files: ['apps/docs/src/snippets/**/*.css'],
      rules: { 'selector-class-pattern': null },
    },
  ],
  rules: {
    'color-no-hex': true,
    'color-named': 'never',
    'function-disallowed-list': [
      'rgb',
      'rgba',
      'hsl',
      'hsla',
      'hwb',
      'lab',
      'lch',
      'oklab',
      'oklch',
      'color',
    ],
    // margin/padding/gap/border*/outline*/font-size/box-shadow: no px, rem or em literals.
    'declaration-property-value-disallowed-list': [
      { [LENGTH_PROPERTIES.toString()]: [/(^|[^\w-])-?\d*\.?\d+(px|rem|em)\b/] },
      { message: 'Use a var(--ds-*) token instead of a hand-written length.' },
    ],
    // Only ds-* classes.
    'selector-class-pattern': [
      '^ds-[a-z0-9]+(-[a-z0-9]+)*(__[a-z0-9-]+)?$',
      { message: 'Class names must start with "ds-".' },
    ],
  },
};
