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

## Validation workflow

When all implementations for your recipe are done, please run locally the linter commands and fix any possible errors.

You can then submit a Pull Request under the ODS repository. We'll review it as soon as possible.
