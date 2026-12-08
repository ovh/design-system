# ODS Recipes

## Use a recipe

The [Recipe Gallery](https://ovh.github.io/design-system/latest/recipes/components) shows each recipe live, with its source code to copy into your project.

You can also render a recipe from this package:

```tsx
import { DashboardCard } from '@ovhcloud/ods-recipes';

<DashboardCard.CssModule />
```

Some recipes also come in Tailwind CSS (`DashboardCard.Tailwind`). These variants ship their classes, not their CSS: add this package to the files Tailwind scans, or they render with no layout of their own. See the [Tailwind CSS guide](https://ovh.github.io/design-system/latest/guides/tailwind#recipes).

## Create a new recipe

From the root of the `design-system` project, run the following:

```shell
pnpm new:recipe
```
Then follow the prompt.

## Repository structure

When working on a recipe, you'll have your own small project to work with located under `ods-recipes/src/components/<your-component>`.

You should not update any files outside of this directory.

### Commands

In your component directory, you have access to the following commands:

- `pnpm start`: start a development storybook that you can use to implement your recipe
- `pnpm lint:css`: run the linter rules regarding CSS files (if any)
- `pnpm lint:scss`: run the linter rules regarding SCSS files (if any)
- `pnpm lint:ts`: run the linter rules regarding TS files

### Folders

#### Implementation directories

You'll mainly work under the `src` directory under which you'll find one or more implementation directory,
depending on the configuration you choose during the init script prompt
(by default you should at least see a `css-modules` directory).

Each contains an `index.tsx` file where you should start writing your recipe code .

Please implement each of those directories before submitting any recipe.

The `css-modules` implementation is mandatory and should not be bypassed.

#### Dev stories

The file `dev.stories.tsx` contains all the test frames that will be rendered on the development storybook when running `pnpm start`.

Use this file as you please to create as many use case that you need to validate your recipe.

Example of two stories:
```tsx
export const Default = () => (
  <MyComponent.CssModule />
);

export const Disabled = () => (
  <MyComponent.CssModule disabled />
);
```

#### README.md

The `src/README.md` file is the content of the recipe page in the documentation. Write it in this shape:

```markdown
# Recipe Name

One sentence that sums up the recipe, shown above the live preview.
Then the rest of the description: what the recipe is made of, and when to use it.

## Do's & don'ts

### Do

- One guideline per item.

### Don't

- One pitfall per item.

## Any other section
```

- The `# Title` is not displayed, the page already shows the recipe name.
- The first sentence of the first paragraph becomes the page's summary line, so keep it short and self-contained.
- The `## Do's & don'ts` section, with its `### Do` and `### Don't` lists, is displayed in two columns, like on component pages.
- Any other `##` section is displayed under the page's "Overview", in the same order.
- The recipe name and the ODS components it uses are emphasized automatically: no need to put them in bold.
- The "Components used" list is built from the recipe's code, not from the README.
- A README left as `TODO` is treated as empty: the page then only shows the preview, the components and the source.

#### index.ts

The file `index.ts` contains the metadata of the recipe (used by our documentation system), when adding a new recipe
you'll have to define the right `SEARCH_TAG` tags for the recipe (you can leave the rest untouched).

In case, you think a tag is missing for your use case, feel free to add it to the enum list in `ods-recipes/src/constants/search-tag.ts`
(if you have any doubt about how relevant the tag may be, feel free to contact us).

The tags are what the Recipe Gallery filters on. Use the ones that describe what the recipe is for:

| Tag | Use it for |
| --- | --- |
| `ai` | Conversation with an assistant, generated content. |
| `cart` | Ordering: cart, checkout, order actions. |
| `dialog` | Recipes that open in a modal or a drawer. |
| `form` | Fields and groups of fields the user fills in. |
| `interactive` | Recipes whose content changes when the user acts on them. |
| `media` | Recipes built around an image or a video. |
| `presentation` | Read-only display of content. |
| `product` | Presentation of an offer: card, tile, list of features. |
| `status` | Feedback on a state or on the result of an action. |
| `website` | Sections of a public website page. |

##### Variants

A recipe can offer several looks for the same content. Declare them in the metadata, the first one being the default:

```ts
metadata: {
  name: 'my-recipe',
  reactTag: 'MyRecipe',
  tags: [SEARCH_TAG.presentation],
  variants: [
    { name: 'stacked', description: 'Content above the media.' },
    { name: 'split', description: 'Content beside the media.' },
  ],
},
```

Put the files of each variant in `src/css-modules/variants/<name>/`, and keep what the variants share directly in `src/css-modules/`.
Each declared variant needs its folder, and each folder needs to be declared: the build fails otherwise. A variant name
can only be declared once, and the variants are CSS Modules only: a `src/tailwind/variants/` folder fails the build.

##### Examples

A recipe that needs props to render declares the props to use in `examples`, beside `CssModule` and `Tailwind`:
one entry per variant name, or a single `default` entry when the recipe has no variant. Any other key fails the build.
The documentation does not render the examples yet.

```ts
examples: {
  split: { title: 'A title', variant: 'split' },
  stacked: { title: 'A title', variant: 'stacked' },
},
```

## Validation workflow

When all implementations for your recipe are done, please run locally the linter commands and fix any possible errors.

You can then submit a Pull Request under the ODS repository. We'll review it as soon as possible.
