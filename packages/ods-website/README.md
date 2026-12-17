# ODS Website

Website components and recipes built on the OVHcloud Design System v20, for the OVHcloud websites that consume them.
The consumer is an Astro site that hydrates only a few islands, so every entry renders to useful static HTML with no JavaScript,
and nothing a visitor needs (opening a question, submitting a search) depends on hydration.

The package has two kinds of entry:

- a **component** (`src/components/<name>/`): one reusable block, such as `RichText`, which renders HTML from a content editor;
- a **recipe** (`src/recipes/<name>/`): a section made of components and ODS components, with one or more variants, such as `Hero`, `Faq` or `TextMedia`.

## Private, and why

`package.json` sets `"private": true`: this package is not published on its own; its entries reach npm only inside the built docs of
`@ovhcloud/ods-docs` (below). The package is the website's own sections,
not part of the design system's public release. Lerna still bumps it with each ODS release, as it does every private package
of the repository, so its version follows ODS and its `feat(website)` and `fix(website)` commits appear in the root `CHANGELOG.md`. Its consumers are the docs site
(`packages/docs`), which reads its JSON and renders its entries, and the OVHcloud websites that import it.
It must stay out of `packages/mcp`, which is published to npm.

## Layout

- `src/components/<name>/` and `src/recipes/<name>/`: one folder per entry. Root files (`<Name>.tsx`, `<Name>.types.ts`, `<Name>.module.scss`,
  `README.md`, `index.ts`) are the entry's source. Files under `variants/<variant>/` belong to one variant, and the folder name must equal
  the variant name in the metadata.
- `src/recipes/<name>/` keeps the markup shared by several variants once, at its root (`HeroBody.tsx`, `FaqItems.tsx`, `TextMediaBody.tsx`).
- `src/shared/`: the link (`ActionLink`) and the image (`MediaImage`) renderers. Every link and image rendered from a prop object goes through them,
  so the extra HTML and `data-*` attributes of the object (tracking, CMS editing) reach the element.
- `src/constants/`: the entry types (`WebsiteEntry`, `WebsiteMetadata`, `WebsiteVariant`), the tag list and the action and media types.
- `src/styles/_layout.scss`: the shared breakpoints, container widths and mixins. Recipes use it and never write a media query or a raw size.
- `src/styles/_link.scss`: the link of running text, shared by the rich text and the text media body.
- `src/index.ts`: exports the components, the recipes, their types and `WEBSITE_ENTRIES`, keyed by `reactTag`.
- Unlike `packages/ods-recipes`, this package has no Tailwind source, no Storybook and no plop generator: its entries are SCSS modules
  with their README and their metadata. The docs render the `examples` of each entry's `index.ts`.
- `dist/ods-website.json` (`@ovhcloud/ods-website/json`): the metadata, README, sources and variant sources of every entry, written by
  `scripts/generate-website-json.mjs`. The docs read it.

## Adding a component or a recipe

1. Create `src/components/<name>/` or `src/recipes/<name>/`. Name the folder in kebab case: the JSON generator matches it to the entry by
   its `reactTag`, the PascalCase of the folder name (`text-media` is `TextMedia`), and fails the build on a mismatch.
2. Write the component or the recipe with its entry in `index.ts`: `Component`, `examples` (plain props, one per variant for a recipe,
   one `default` for a component) and `metadata` (`kind`, `name`, `reactTag`, `tags`, `variants` with their `name` and `description`).
   Every visible string and every accessible label is a prop: the package ships no default text, and no brand or universe name
   (`ovhcloud`, `kimsufi`, `webcloud`, `baremetal`, `generic`) appears in a class, prop, variant or file name.
3. Add the entry to `src/index.ts` (the exports and `WEBSITE_ENTRIES`).
4. Write the stylesheets with the design-system tokens only: the token rule (below). Typography comes from the ODS `Text` component or the
   `ods-text-*` mixins; a size with no preset is a named variable of `src/styles/_layout.scss`.
5. Write `README.md` in the shape of `packages/ods-recipes/README.md`: a title, a one-sentence summary, a description, a
   `## Do's & don'ts` section with `### Do` and `### Don't` lists, and `## Differences from the source` where the port departs from the source look.
6. Check it: `pnpm --filter @ovhcloud/ods-website run build:prod`, `test:spec`, `test:ssr`, `lint:scss`, `lint:ts`.
   `test:ssr` renders every example with no DOM, so an example must be plain props.
7. Regenerate the docs: `pnpm --filter @ovhcloud/ods-docs run build` rebuilds the docs from `dist/ods-website.json`, and the llms documents
   in `packages/docs/assets/llms/website-*.txt`. Commit them with the change.

### The token rule

Stylesheets use the semantic v20 tokens (`--ods-semantic-*`) and no raw colour, font or size. Integer counts in `repeat()` are
allowed. `pnpm --filter @ovhcloud/ods-website run lint:tokens` (also run by `build:prod` and `lint:scss`) rejects a raw length or
colour, a font named in the stylesheet, a palette token (`--ods-palette-*`), a retired name (the list of `packages/themes/scripts/retired-tokens.txt`), an unknown token
name and a colour token of another role than the property it paints (a content colour as a background, a surface as a text colour).
The two public overrides of the ODS link, `--ods-link-underline-thickness` and `--ods-link-underline-thickness-hover`, are accepted.
Confirm a token in `packages/themes/dist/white-label/light.css` before using it: the semantic names are the same in every theme.
The raw values of the source measures are declared once, in `src/styles/_layout.scss`, and nowhere else.

When the nearest token changes the look of a section, the token wins and the README says so under `## Differences from the source`.

## Commands

- `pnpm run build:prod`: lint the tokens, type-check, bundle and generate the JSON.
- `pnpm run test:spec`: Vitest specs (`src/**/*.spec.tsx`) and the generator specs.
- `pnpm run test:ssr`: render every entry and example with `renderToStaticMarkup`, after `build:prod`. The CI runs it through `test:e2e:ci`, after the build.
- `pnpm run lint:scss` (tokens, then stylelint) and `pnpm run lint:ts`.

## Deferred

Not ported yet, on purpose:

- The Kimsufi promotional Hero (it needs the Kimsufi theme).
- The bare metal edge-to-edge TextMedia (it needs the SpecBlock section).
- Video in the stacked TextMedia.
- The bare metal look of the Faq, and the slide-down animation of its answers.
- The PromoBadge component: the ODS Badge has a `promotion` status, so it is dropped rather than ported.
- `pnpm new:recipe` does not yet offer a website target: entries are written by hand, as above.

## What the docs make public beyond this package

The package stays private, but the docs are published, so each docs deployment, and each npm release of `@ovhcloud/ods-docs`, exposes
more than the package:

- the entry pages of the docs show the source code of every website entry (the `Source code` block of each page, with the entry's
  root files and the selected variant's files);
- the committed `packages/docs/assets/llms/website-components.txt` and `website-recipes.txt` list the name, summary, tags,
  variant descriptions and ODS components of every entry;
- the search index of the docs carries the README text, tags and variant descriptions of every entry;
- `@ovhcloud/ods-docs` is published to npm with its `dist`, which bundles `WEBSITE_ENTRIES` and `dist/ods-website.json`: the metadata,
  README and sources of every entry.

This package is not published on its own; its entries reach npm only inside the built docs of `@ovhcloud/ods-docs`, and `packages/mcp`
does not read it.
