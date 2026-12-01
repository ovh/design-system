# Rich Text

Renders HTML produced by a content editor, such as a paragraph, a list, a link or a table, with the typography and the colours of the design system.
Use it when the text comes from a CMS as HTML and must keep its own structure, instead of being split into props.

The component renders a `div` by default. Use `as="span"` when it sits inside a heading, because a heading cannot contain a `div`.

## Do's & don'ts

### Do

- Sanitise the HTML before it reaches the component, with the sanitiser of your CMS or of your application.
- Pass `as="span"` when the content is placed inside a heading.
- Pass a `className` to adjust the spacing or the width of the block around the content.

### Don't

- Don't pass HTML that has not been sanitised: the component injects it as is, with `dangerouslySetInnerHTML`.
- Don't use it for a short label or a single sentence that a prop can carry; a plain string is enough.
- Don't rely on the component to add the tracking or CMS editing attributes of the content: they must be part of the HTML.
