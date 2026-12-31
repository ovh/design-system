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

Each theme has its own folder, `src/aluminium`, `src/blue-jeans` and `src/white-label`, independent
of the others. In each, the palette values are in `_variables.scss`, and the semantic roles, which
point at the palette, are in `light.scss`. `dark.scss` uses `light.scss` and only re-declares what the dark mode
changes: a value shared by both modes, such as a radius, is set in `light.scss` only.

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
here), the critical border is red-400 (Aluminium dark uses red-500, which is under 3:1 on a selected
Tile here), and a hovered FileUpload row takes red-100. The focus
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

`pnpm build:prod` ends with `npm run check:contrast`, which checks the two white label `tokens.json`
files against the pairs of `scripts/check-contrast.js`. It exits with 1, and fails the build, when
a pair is under its minimum (4.5:1 for text, 3:1 for control borders and non-text), when a token is
missing or when a file cannot be read. It prints nothing when every pair passes. The other themes
are not checked yet: Aluminium dark and the two Blue Jeans modes fail some pairs. From a clone of
this repository (`scripts/` is not published), run the script on a theme by hand, with `--verbose`
to see each ratio:

```bash
node scripts/check-contrast.js --verbose aluminium-dark
```
