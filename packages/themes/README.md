# ODS Themes

## How to update ods-icon font?

The ods-icon font is managed through icomoon.

1. Update the font files and the selection:

- go to the icomoon app: https://icomoon.io/app/#/projects
- click on `Import Project` and select the `selection.json` file located in `assets/fonts/ods-icon/icomoon`
- add/remove/update the icons you want
- click on `Generate Font` on the bottom, double-check that all icons and names are correct, then click on `Download`
- unzip the downloaded file and copy all files from its `fonts` subdirectory plus the `selection.json` into `assets/fonts/ods-icon/icomoon`

2. Build the project

Run `npm run build:prod` at the root of the project. It also rewrites the base64 copy of the font
read by `fonts-base64`, `assets/fonts/ods-icon/icomoon/_icomoon.scss`: commit it with the font
files, `lint:css` fails when it is out of date.

The new font is now available for other projects to use.

3. Update `ods-icon`

Depending on your changes, you may need to go update the `ods-icon` component constants with the updated values.

You'll find the value of each icon content in the `style.css` file in the icomoon extracted directory previously downloaded.

/!\ Some components are using icon content directly, you need to double-check if your changes did not break anything for those.
(you can found them using a search on `@include icon.ods-icon();` in the `ods-react/src/components` directory)

/!\ Please check also the icon tags list on the storybook icon story (`storybook/src/constants/iconTags.ts`).

## How to update the theme values?

Each theme has its own folder, `src/aluminium`, `src/blue-jeans`, `src/white-label` and `src/kimsufi`,
independent of the others, except that `kimsufi` builds on `white-label`. In each, the palette values are in `_variables.scss`, and the semantic roles, which
point at the palette, are in `light.scss`. `dark.scss` uses `light.scss` and only re-declares what the dark mode
changes: a value shared by both modes, such as a radius, is set in `light.scss` only. Kimsufi is the
exception: each of its modes uses the same mode of the white label, then re-declares what Kimsufi
changes in it, so its `dark.scss` uses the white label's `dark.scss`, not its own `light.scss`. The
brand ramp and the heading font, the same in both modes, are in `_shared.scss`.

`pnpm build:prod` compiles each mode to a single stylesheet (`dist/<theme>/<mode>.css`, the two
modes merged into one `:root` by `scripts/bake-themes.js`) and regenerates its
`<mode>.tokens.json`. `pnpm tokens:resolve` prints what each token resolves to.

## The white label theme

`src/white-label` is a neutral theme with no OVHcloud brand color, in light (`white-label/css`) and
dark (`white-label-dark/css`). It declares every semantic token, so a product using only it renders
every ODS component. Its look is graphite on slate: the primary (`brand`) is near-black in light and
near-white in dark, the page is white and the other neutrals (text, borders, header, muted areas,
selection) carry a faint blue-gray tint. The status colors are those of Aluminium in light; in dark,
the critical ink is red-200 (Aluminium dark uses red-300, which is under 4.5:1 on a selected row
here), and a hovered FileUpload row takes red-100. The focus
ring is blue, `blue-600` in light and `blue-400` in dark: in dark, a white ring would be 1.12:1 next
to the near-white primary.

Two choices differ from the other themes:

- The `slate` family is new, added to the palette of the white label only. The accent ramp points
  at it. The white label has no `navy` family.
- The `brand` ramp re-indexes the `gray` family: `brand-500` is `gray-800` (`#333333`), `brand-600`
  is `gray-900` and `brand-700` is black. In light, `brand-600` is the hover of the solid controls,
  and `brand-700` the visited link and the brand color (the fill of the Logo), apart from the
  `brand-500` link at rest and on hover. Here the same ramp also paints the checked form controls,
  the selected items and the text of the ghost and outline brand Buttons. The dark mode reads
  `brand-100` to `brand-400`, and `brand-500` only as the hover and active of the ghost and outline
  Buttons. A theme that re-aims the brand ramp re-declares all of it: `brand-500` needs 4.5:1 against
  white (the light primary, and the white ink on that dark hover), and `brand-300` 4.5:1 on the raised
  surface (`surface-raised`, lighter than the dark page).

`pnpm build:prod` ends with `npm run check:contrast`, which checks the white label and the Kimsufi
`tokens.json` files, in both modes, against the 43 pairs of `scripts/check-contrast.js`. It exits
with 1, and fails the build, when a pair is under its minimum (4.5:1 for text, 3:1 for control
borders and non-text), when a token is missing or when a file cannot be read. It prints nothing when every pair passes. The other themes
are not checked yet: Aluminium dark and the two Blue Jeans modes fail some pairs. From a clone of
this repository (`scripts/` is not published), run the script on a theme by hand, with `--verbose`
to see each ratio:

```bash
node scripts/check-contrast.js --verbose aluminium-dark
```

## The Kimsufi theme

`src/kimsufi` carries the look of the Kimsufi website, in light (`kimsufi/css`) and dark (`kimsufi-dark/css`). It is built on the white label and holds only its differences: a `kimsufi-blue` family as the brand ramp, a navy heading ink, `twilight` text, gray structure borders, a navy overlay shadow, the lime promotion color and the heading font.

```ts
import '@ovhcloud/ods-themes/kimsufi/css';
// or
import '@ovhcloud/ods-themes/kimsufi-dark/css';
```

- The heading font token names `Recursive` first. The theme does not ship that font: the page loads it, and headings fall back to Source Sans 3 without it.
- The website has no dark mode, so the dark one is derived: the white label's slate surfaces and inks, the blue kept as a solid fill (`brand-500`, white ink, `brand-600` on hover), the brand inks at `brand-300` on a dark surface, and the ghost and outline hover on `brand-800`, the hex Aluminium dark uses too.

The values come from the stylesheet of the website. Each of its variables is listed with the token to use under this theme, or none (light mode unless noted):

| Website variable | Value | Token | Note |
| --- | --- | --- | --- |
| `--kimsufi-blue-primary` | `#0f71d4` | `--ods-semantic-color-surface-brand` (`brand-500`) | the brand ink is `brand-600`, see below |
| `--kimsufi-blue-hover` | `#0f60b2` | `--ods-semantic-color-interaction-brand-hover` (`brand-600`) | |
| `--kimsufi-blue-dark` | `#043263` | `--ods-semantic-color-interaction-brand-visited` (`brand-700`) | visited link (dark: `brand-200`) |
| `--kimsufi-blue-pale` | `#ddecff` | `--ods-semantic-color-interaction-brand-subtle-hover` (`brand-100`) | |
| `--kimsufi-blue-light-hover` | `#d8eafd` | `--ods-semantic-color-interaction-brand-subtle-hover` (`brand-100`) | nearest: `#ddecff` |
| `--kimsufi-blue-cyan` | `#bef1ff` | none | same value as `blue-200`, which no role takes |
| `--kimsufi-blue-bg-emphasis` | primary at 12% | none | no brand-tinted surface role; `brand-100` is the nearest solid |
| `--kimsufi-blue-overlay` | primary at 50% | none | nearest: `color-mix()` on `--ods-palette-brand-500` |
| `--kimsufi-yellow` | `#cdfb37` | `--ods-semantic-color-surface-decorative-promotion` (`--ods-palette-kimsufi-lime`) | in both modes |
| `--kimsufi-yellow-dark` | `#6f9200` | none | no role of its own (used twice on the website) |
| `--kimsufi-color-heading` | `#00185e` | `--ods-semantic-color-content-heading` (`brand-800`) | |
| `--kimsufi-color-text` | `#4d5592` | `--ods-semantic-color-content-text` (`twilight`) | |
| `--kimsufi-color-neutral` | `#4d4d4d` | `--ods-semantic-color-content-neutral` (`gray-600`) | nearest: `#666666` |
| `--kimsufi-color-white` | `#ffffff` | `--ods-semantic-color-surface-page`, `--ods-semantic-color-content-on-brand-solid` | by role: surface or ink |
| `--kimsufi-bg-alt` | `#f2f2f2` | `--ods-semantic-color-surface-muted` (`gray-100`) | same value |
| `--kimsufi-bg-neutral` | `#f9f9f9` | none | `gray-50` has no role of its own |
| `--kimsufi-bg-hover` | `#f8f9fa` | `--ods-semantic-color-interaction-highlight` | nearest: `#f1f4f8` |
| `--kimsufi-bg-panel` | `#f8f9fc` | none | `gray-50` has no role of its own |
| `--kimsufi-border-color` | `#cccccc` | `--ods-semantic-color-border-container` (`gray-300`) | see below for controls |
| `--kimsufi-border-light` | `#e6e6e6` | `--ods-semantic-color-border-separator` (`gray-200`) | same value |
| `--kimsufi-shadow` | `0 4px 16px` navy at 12% | `--ods-semantic-shadow-overlay` | nearest: the white label's geometry, its color `brand-800` |
| `--kimsufi-radius-sm` | `4px` | `--ods-semantic-size-radius-control` | same value |
| `--kimsufi-radius-md` | `8px` | `--ods-semantic-size-radius-container` | same value |
| `--kimsufi-font-body` | Source Sans 3 | `--ods-semantic-font-family-body` | same value |
| `--kimsufi-font-display` | Recursive | `--ods-semantic-font-family-heading` | |

Where the theme departs from the website:

- The border of a form control stays the white label's `slate-500` (`#64748b`): the website's `#cccccc` gives 1.6:1 on a white field, under the 3:1 a control border needs.
- The stops 50, 200, 300 and 400 of `kimsufi-blue` are derived on the hue of the primary blue, and 900 on the hue of 800; the website has no value for them. The stop 800 is the white label's `blue-800`, the same hex as the heading.
- The brand ink (`--ods-semantic-color-content-brand`: links, outline and ghost buttons) is `brand-600` (`#0f60b2`) in light, not the primary blue: the primary gives 4.33:1 on the muted surface and 4.23:1 on a selected row, under the 4.5:1 a text needs. The primary blue stays the solid fill.
- The focus ring is the primary blue (`brand-500`) in light, and `brand-300` in dark.
- The lime is set through `surface-decorative-promotion` in both modes, not through the shared `--ods-palette-decorative-promotion` primitive, which keeps the white label's value.
- In dark, a brand button darkens on hover to `brand-600`: its white ink gives 6.29:1, but the hover fill gives 2.97:1 against the page and 2.72:1 against a raised surface, under the 3:1 of a control border. `check:contrast` tests the hover on `surface-brand` only, not on the page.
- In dark, the ghost and outline hover is `brand-800`: its white ink gives 16.25:1, and the fill gives 1.15:1 against the page, the same as in Aluminium dark.
- The website's light backgrounds `#f9f9f9`, `#f8f9fa` and `#f8f9fc` have no role of their own: the hover tint is `interaction-highlight`, the others are left to the white label.

Both modes pass `pnpm check:contrast`, which runs them with the white label.
