# Project overview

This page presents the Design System project in plain language. It is meant for clients, recruiters and managers, so it avoids technical detail. The file-by-file technical description is kept separately for the people who maintain the code.

## What the project is and what it is for

The Design System is a kit of ready-made building blocks for websites and web applications. Instead of designing and programming every button, form field or table from scratch for each new project, a team picks them from this kit. Every project built with it then looks consistent and behaves in the same, predictable way.

The kit has three parts:

- **Components**: the visible building blocks, such as buttons, form fields, dialogs and tables. They are written for React, a very popular tool for building web interfaces.
- **Design tokens**: the shared decisions behind the look of every component, such as the colours, the spacing, the corner roundness and the text sizes. They are stored once and reused everywhere, so changing a colour in one place changes it in every component.
- **Icons**: a small set of simple pictures, such as arrows, a magnifying glass or a trash can, that fit the same visual style.

The three parts are prepared as separate packages that can be installed from npm, the public shop where developers share software libraries. The kit also comes with a documentation website and an example application, so that newcomers can see the components working before they use them.

This project also serves as the visual foundation for the other projects in the portfolio.

## What is ready

All the components planned for the first version are finished and have passed the quality checks. The table below lists each one. The status is Ready (finished and approved), In progress (being built or checked) or Planned (agreed but not started).

| Component      | Status | What it does                                                                        |
| -------------- | ------ | ----------------------------------------------------------------------------------- |
| Button         | Ready  | A clickable button for actions, in several looks and sizes, with a loading state.   |
| IconButton     | Ready  | A compact button that shows only an icon and always has a hidden text label.        |
| Field          | Ready  | Joins a label, a short help text and an error message to a form control.            |
| Input          | Ready  | A single-line text box.                                                             |
| Textarea       | Ready  | A text box for longer, multi-line answers.                                          |
| Select         | Ready  | A drop-down list for choosing one option.                                           |
| Checkbox       | Ready  | A tick box for choices that can be turned on or off, including a partly ticked one. |
| RadioGroup     | Ready  | A set of options of which only one can be chosen.                                   |
| Switch         | Ready  | An on and off toggle, like a light switch.                                          |
| Alert          | Ready  | A highlighted message that informs, warns or reports an error.                      |
| Toast          | Ready  | A short notification that appears briefly and then disappears by itself.            |
| Spinner        | Ready  | A small rotating indicator that shows something is loading.                         |
| Skeleton       | Ready  | A grey placeholder that mimics the content while it loads.                          |
| Badge          | Ready  | A small label, such as a status or a counter.                                       |
| Dialog         | Ready  | A window that opens over the page and asks for the user's attention.                |
| Popover        | Ready  | A small floating panel attached to a button.                                        |
| Tooltip        | Ready  | A short hint that appears when hovering or focusing an element.                     |
| DropdownMenu   | Ready  | A menu of actions that opens from a button.                                         |
| Stack          | Ready  | Arranges its children in a row or a column with even spacing.                       |
| Grid           | Ready  | Arranges its children in columns that adapt to the screen width.                    |
| Card           | Ready  | A framed box that groups related content.                                           |
| Tabs           | Ready  | Switches between several panels of content from a row of labels.                    |
| Accordion      | Ready  | A list of headings that expand and collapse their content.                          |
| Table          | Ready  | A data table that can be sorted by column.                                          |
| Pagination     | Ready  | Page numbers and arrows for moving through long lists.                              |
| DataTable      | Ready  | A complete table that already includes sorting and pagination.                      |
| VisuallyHidden | Ready  | Text that only screen readers announce, used to name things that have no label.     |

Besides the components, the following are also finished:

- The design tokens, with a light theme and a dark theme.
- The icon set, with 30 icons.
- A documentation website with a getting started page, guides for changing the look of the components and a page that explains how accessibility was checked.
- An example application, called TeamTasks, that uses the kit to build a small task manager with a form and a data table.
- The preparation of the first public version, number 1.0.0, together with a step-by-step guide for publishing it. The publishing itself is done by hand by the maintainer, never automatically.

## How quality is guaranteed

Quality is checked by machines on every change and by people before a piece of work is accepted.

**Accessibility.** The components are built so that everybody can use them, including people who cannot use a mouse, people who use a screen reader (software that reads the page aloud) and people with low vision. The reference is WCAG 2.1 level AA, the international guidelines for accessible websites. In practice this means that:

- every interactive component can be used with the keyboard alone;
- the element that has the keyboard focus is always clearly outlined;
- the colours have enough contrast between text and background;
- the pages still work when zoomed in or viewed on a very narrow screen;
- animations are switched off for people who ask their device for less motion.

A final audit went through every component against these guidelines, and the results and the few justified exceptions are published in the documentation.

**Automatic tests.** About 1,500 automatic tests run on every change. They check that each component behaves as described, that the keyboard works, that the accessibility rules are met and that the published packages contain exactly what they should. A change that breaks any of them is rejected until it is fixed. A size limit also keeps each component small, so that websites using the kit stay fast.

**Light and dark themes.** Every component is designed and checked in both a light and a dark appearance, and the colour contrast is tested in both.

**A four-step working process.** Each piece of work is planned first, then built, then tested by a different person or agent from the one who built it, and only then closed. A piece of work that fails the tests goes back to be fixed, and nothing is closed without a passing test report.

## Next steps by phase

The project is organised in six phases. The table shows where each one stands and what is still open.

| Phase                 | Status      | What remains                                                                                                                                                                                                   |
| --------------------- | ----------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Foundations           | Ready       | Nothing is pending. The design tokens, the themes, the icons, the shared styles and the testing tools are in place.                                                                                            |
| Forms                 | Ready       | Nothing is pending. All form components are finished.                                                                                                                                                          |
| Overlays and feedback | Ready       | Nothing is pending. Dialogs, menus, hints and notifications are finished.                                                                                                                                      |
| Layout and data       | Ready       | Nothing is pending. Layout helpers, tabs, accordion, tables and pagination are finished.                                                                                                                       |
| Publishing            | In progress | The first version is prepared. The maintainer still has to publish it to npm by hand. A proposed improvement would write a separate change summary for the tokens and the icons packages.                      |
| Documentation         | In progress | This overview and the technical reference are being written. A planned improvement adds a link in the getting started page, and proposed ones would check the automatically generated pages of each component. |

After the first version is published, new components and improvements will be planned in the same way: proposed, approved by the project owner, built, tested and closed.

## Last updated

2026-12-17
