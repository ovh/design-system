# Text Media

A section with a title, a text and an image, in one of two layouts: `split`, the text and the media side by side, or `stacked`, the text above a full-width media.
Use it to present a feature, a benefit or a case study next to a visual.

`split` is the default. It puts the text and the media side by side, half each, from the tablet breakpoint, and stacks them on mobile with the text first. It takes badges and up to two calls to action: the primary one is the filled button, the secondary one the outlined button. `mediaPosition="start"` puts the media on the start side. `surface="decorative"` puts the section on the decorative surface, as a full-width band.

`stacked` puts a text block above a full-width rounded media. `mediaPosition="top"` puts the media above the text, and `mediaRatio="16/9"` crops the media to that ratio.

Calls to action are real links, so they work with no JavaScript. The text is server-rendered in full.

## Do's & don'ts

### Do

- Pass the image `alt` as a text that describes what the image shows. Pass `alt=""` for a decorative image: the attribute is then rendered empty, not left out.
- Pass the description as `ReactNode`. Wrap CMS HTML in `RichText` so that its links and lists get the design system's typography.
- Keep the badges short, one or two words each, and at most five of them.
- Give each call to action a label that says what the link does, and pass `href` for each.
- Pass the tracking and CMS editing attributes in the action or the media object, for example `data-tc-clic` on an action or `data-dam-id` on the media.
- Pass the image's intrinsic `width` and `height` in the media object: the browser then reserves its space before it loads, and the page does not shift. The image still scales to its column.
- Alternate `mediaPosition` between successive sections of a page, so that the sides change down the page.
- Pass `headingLevel={3}` when the section sits under an `h2`, so the title stays in the outline order.

### Don't

- Don't pass a `variant="stacked"` with `badges` or actions: the stacked layout renders only the title, the description and the media.
- Don't use `surface="decorative"` on more than one section of a page: the band is meant to emphasise one feature.
- Don't write a generic `alt` such as "image" or "illustration", and don't leave `alt` out.
- Don't pass HTML that has not been sanitised as a description: use `RichText` with sanitised HTML only.
- Don't count on JavaScript for a call to action: it is a plain link, and its `onClick` only adds to it.

## Differences from the source

- The source's Bootstrap grid is replaced by the recipe's own flex layout: the split columns are half each from the tablet breakpoint, and the source's `order-md-*` reversal is a modifier class.
- The `surface="decorative"` band uses `--ods-semantic-color-surface-accent-subtle`, a neutral accent tint, in place of the source's cyan-to-blue gradient: the status surfaces (information, success…) are kept for statuses.
- The title uses the design system's 24px heading preset for both layouts. The source's 36px title of the baremetal stacked section is not reproduced.
- The calls to action are design system buttons on anchors: the primary is the filled look and the secondary the outlined look.
- The stacked media uses the design system's container radius, in place of the source's pill radius.
- The source's tracking hooks are not built in: they are passed through the action and media objects.
- The side gutter of both layouts is 16px (`--ods-semantic-size-space-gap-group`) on every width. The source's section uses the `container` class, which pads 1rem (16px) on each side through its `responsive-container` mixin, so the gutter is the same value; the port keeps it below the tablet breakpoint too, where the source has the same padding.
- The source's video embed and specs blocks of the baremetal stacked section are not ported.
