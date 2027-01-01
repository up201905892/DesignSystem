/**
 * Fences the lines of JSX that the JSDoc of a component writes without a code fence (the text after
 * `@example`). Storybook renders the description as Markdown, which would turn `<Button ...>` into
 * real (empty, unnamed) HTML elements: axe rules `button-name`, `nested-interactive` and
 * `aria-prohibited-attr`. A run of lines that start with `<` becomes a `tsx` code block; text that is
 * already inside a fence is left as it is.
 */
export function fenceJsxExamples(markdown: string): string {
  const out: string[] = [];
  let inFence = false;
  let inJsx = false;
  for (const line of markdown.split('\n')) {
    if (/^\s*(```|~~~)/.test(line)) {
      if (inJsx) {
        out.push('```');
        inJsx = false;
      }
      inFence = !inFence;
      out.push(line);
      continue;
    }
    const isJsx = !inFence && /^\s*<[A-Za-z]/.test(line);
    if (isJsx && !inJsx) out.push('```tsx');
    if (!isJsx && inJsx) out.push('```');
    inJsx = isJsx;
    out.push(line);
  }
  if (inJsx) out.push('```');
  return out.join('\n');
}
