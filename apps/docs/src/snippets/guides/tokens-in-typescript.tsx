import { tokens } from '@up201905892/tokens';

// Theme-aware values: use the CSS variable. The browser picks the value of the current theme.
export const textColor = 'var(--ds-color-text-default)';

// Fixed values: the object has the primitives of the palette and the scales, typed and with
// autocompletion. They do not change with the theme, so use them for things such as a chart
// library that needs a number or a colour string, or to compute a size.
export const chartSeries = [tokens.color.primary[600], tokens.color.success[600]];
export const gutter = tokens.space[4]; // "1rem"

// A typo is a compile-time error:
// tokens.color.primary[650]  // Property '650' does not exist ...
