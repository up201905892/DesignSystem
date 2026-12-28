import { ArgTypes, Description, Primary, Stories, Subtitle, Title, useOf } from '@storybook/blocks';
import { fenceJsxExamples } from './description';
import { ScrollRegion } from './ScrollableTable';

/** Description of the component, with the JSX examples of the JSDoc as code (see `description.ts`). */
function ComponentDescription() {
  const resolved = useOf('meta', ['meta']);
  const docs = resolved.preparedMeta.parameters?.['docs'] as
    { description?: { component?: string } } | undefined;
  const text = docs?.description?.component;
  return text ? <Description markdown={fenceJsxExamples(text)} /> : null;
}

/**
 * Docs page of every component (`tags: ['autodocs']`). It is the Storybook default page with
 * `ArgTypes` (read-only table of props, from the JSDoc) in place of `Controls`: the editable controls
 * of Storybook have invalid ARIA (`aria-readonly` on a `div`) and no accessible names, which the axe
 * audit of the pages reports (DS-065). The table scrolls inside a named region at 320px.
 */
export function DocsPage() {
  return (
    <>
      <Title />
      <Subtitle />
      <ComponentDescription />
      <Primary />
      <ScrollRegion regionLabel="Props">
        <ArgTypes />
      </ScrollRegion>
      <Stories />
    </>
  );
}
