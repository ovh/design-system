# FAQ

A list of questions, each opening its answer, under an optional title.
Use it to answer the questions a visitor asks most often, in one of two layouts: `plain`, the title and a full-width list, or `framed`, the list in a raised column with an optional aside beside it.

The questions are native `details` and `summary` elements, so every answer is in the HTML and a question opens without JavaScript. The `plain` layout is the default.

## Do's & don'ts

### Do

- Pass the answers as `ReactNode`. Wrap CMS HTML in `RichText` so that its links and lists get the design system's typography.
- Give each item a stable `id`: it is the first argument of `onToggle`.
- Pass `open` on an item to have it open on first render. The visitor then toggles it with no JavaScript needed. `onToggle` is not called for the toggle a browser fires when such an item is inserted: it reports the visitor's toggles only.
- Pass the tracking and CMS editing attributes of an item as its own props, for example `data-tc-clic` or `data-aiwf-*`. Any other `details` attribute (`className`, `lang`) is forwarded the same way.
- Pass `headingLevel={3}` when the FAQ sits under an `h2`, so the title stays in the outline order. Without a title, the questions take that level themselves.
- Pass `aside` only with `variant="framed"`, and keep it short: it sits beside the questions on desktop and below them on mobile.

### Don't

- Don't pass HTML that has not been sanitised as an answer or a question: use `RichText` with sanitised HTML only.
- Don't rely on `onToggle` to open or close an item: the `details` stay uncontrolled, and `onToggle` only reports the change.
- Don't use the same `id` for two items.
- Don't put an empty list of questions in front of a visitor: pass at least one item, or leave the FAQ out of the page.
- Don't write the answers as links with generic text such as "click here".

## Differences from the source

- The source wraps the question in a heading and sets its font size to 16px; the question here uses the design system's heading-6 preset.
- The source's slide-down animation of an opening answer is not ported: the chevron still turns, with the design system's fast motion duration.
- The `plain` layout follows the generic source: each question is a bordered row. The baremetal source has no row borders, a background band and an indented list; it is not reproduced.
- The source spacing values are replaced by the nearest design system spacing tokens (for example the source's 30px row padding becomes `--ods-semantic-size-space-gap-section`).
- The side gutter of both layouts is `--ods-semantic-size-space-gap-group` on every width. The source's `container` class pads 1rem (16px) on each side, through its `responsive-container` mixin, but its `mobile-flush` modifier removes that padding below the tablet breakpoint, so the source FAQ runs edge to edge on a phone. The port keeps its gutter there.
- The source's tracking hooks and CMS attributes are not built in: they are passed as props of each item.
