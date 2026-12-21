# Hero

The opening section of a page: a title with its supporting text, and a visual, in one of three layouts: `split`, a brand band with the text beside the media, `card`, a solid rounded card with a badge and the media, or `search`, a solid rounded card with a search form across its bottom edge.
Use it once per page, at the top, to say what the page is about and to lead to the main action.

`split` is the default. It takes an optional breadcrumb, an eyebrow, a feature checklist and up to two calls to action: the primary one is the filled look, the secondary one the outlined look. The media sits beside the text from the tablet breakpoint, and comes first on mobile.

`card` puts a pill badge and the title on one side and the media on the other. `descriptionPlacement="aside"` moves the description under the media.

`search` puts the title, the description and the media on a card, and a search form across the card's bottom edge. The form is a real GET form that submits to `action`, so it works with no JavaScript. Pass `onSearch` to intercept the submit and receive the trimmed query instead.

The title is a level 1 heading by default. Pass `headingLevel={2}` when the hero sits under another heading. The eyebrow is always a paragraph, so the title stays the only heading.

## Do's & don'ts

### Do

- Use one hero per page, at the top, with `headingLevel` left at 1 for the page's main title.
- Pass the image `alt` as a text that describes what the image shows. Pass `alt=""` for a decorative image.
- Pass `breadcrumb` as an element, for example an ODS Breadcrumb, when the page sits below other pages. The breadcrumb and the description take the on-brand content colour of the band for their text, their links and their focus ring, so that an ODS Breadcrumb, an ODS Text or a `RichText` reads on it. A component that paints its own surface and sets the colour of its text, such as an ODS Badge, keeps its own colours.
- Give each call to action a label that says what the link does, and pass `href` for each.
- Pass the tracking and CMS editing attributes in the action or the media object, for example `data-tc-clic` on an action or `data-dam-id` on the media.
- Pass `inputName` and `searchLabel` in the language of the page, and point `action` at the URL that answers the query. `searchLabel` is the visible label of the field, above it; `searchPlaceholder` is an optional example of a query, like `example.com`, not a replacement for the label.
- Keep the feature checklist to short items, three or four at most.
- Leave the media's `loading` alone: a hero sits above the fold, so its media loads eagerly. Pass `loading: 'lazy'` in the media object only for an image that is not visible on first render.
- Pass the image's intrinsic `width` and `height` in the media object: the browser then reserves its space before it loads, and the page does not shift. The image still scales to its column. The hero image is often the largest element of the first screen: pass `fetchPriority: 'high'` too.

### Don't

- Don't use two heroes on one page, or a hero below the first screen of a page.
- Don't put a heading in `eyebrow`: it is a paragraph, and the title is the heading.
- Don't pass `onSearch` to make the search work: the form already submits to `action`. Pass it only to handle the query in the page.
- Don't pass HTML that has not been sanitised as `description`: wrap CMS HTML in `RichText`, and keep the text short.
- Don't put a component that paints a surface but leaves the colour of its text to its parent, such as an ODS Card, in `breadcrumb` or `description`: what it holds takes the on-brand colours of the band, which do not read on that surface.
- Don't count on JavaScript for a call to action or for the search: both are plain links and a plain form.

## Differences from the source

- The brand band is a solid `--ods-semantic-color-surface-brand`, in place of the source's blue gradients. The text on it is `--ods-semantic-color-content-on-brand-solid`, the content colour the theme declares for that surface, as on the card and search variants. A vertical gradient between two palette stops has no declared content pair: in the white-label dark theme its stops are near black, and the title measured 1.2:1 on them.
- The card and the search card use `--ods-semantic-color-surface-brand` in place of the source's solid blue and its three-stop gradients. The text on them is `--ods-semantic-color-content-on-brand-solid`.
- The title is the design system's `heading-1` preset below the desktop breakpoint, and the display size of the website from the desktop breakpoint up, in place of the source's per-universe sizes and fonts.
- The source's sr-only `seoTitle` pattern is not reproduced: `headingLevel` sets the level of the one title instead.
- The primary call to action is filled with `--ods-semantic-color-surface-control` and labelled in `--ods-semantic-color-content-brand`, the inverse of the band; the secondary one is outlined in `--ods-semantic-color-content-on-brand-solid`. The design system's brand emphasis would not show on a brand surface. On hover, press and focus the primary one fills with `--ods-semantic-color-interaction-brand-hover` and its label turns on-brand: the design system's highlight colour is dark in the dark themes, where the brand label could not be read on it. The focus ring takes the on-brand solid colour, so that it stands out from the band in every theme.
- The side gutter of the band, the card and the search card is `--ods-semantic-size-space-gap-group`, not the inset token: at phone width the text touched the edge of the band. The padding of the card body and of the search card's body and form changed on both axes: the block padding moved from the inset token to the same group token as the inline padding.
- The search form uses the design system's input and button in place of the source's custom input, its red button and its icon-only mobile state. The source's corner notches and hatching image are dropped.
- The search input keeps the text type rather than `type="search"`: the design system's input adds its own submit button with a magnifying glass for that type, which would be a second submit control beside the form's button.
- The source's kimsufi custom primitives are replaced by the design system's components and the recipe's own link renderer.
- The source's domain-order navigation (`window.location`) is dropped: the form's `action` and the optional `onSearch` replace it.
- The source's tracking hooks and default texts and images are not built in: they are passed through the action and media objects and as props.
- The source's breadcrumb of the kimsufi band is a slot: the consumer passes its own breadcrumb.
- The source's feature checklist of the baremetal band renders the design system's check icon.
- The source's promotional hero (kimsufi Display2) is not ported.
