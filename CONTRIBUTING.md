# Contributing to ODS project

OVHcloud Design System is an evolving project, and we welcome contributions from the community.
By keeping our repository open source, we aim to make it easier for anyone to suggest improvements, fix issues, or share ideas.

Whether it’s a small fix or a new feature, every contribution helps improve the quality and usability of the system.
We appreciate the time and effort of anyone who chooses to take part.

Please note that while we welcome contributions, we encourage you to discuss major changes with our team to ensure alignment with the project's goals and overall quality.
Additionally, if you're interested in proposing a new feature, please reach out to us first to avoid duplicating effort, as we may already be working on a similar development.

## Project installation

### Pre-requisites

- [Node.js](https://nodejs.org/) >= 22
- [pnpm](https://pnpm.io/) >= 9
- [Chrome browser](https://www.google.com/intl/fr_fr/chrome/) locally installed (if you need to run the [lighthouse](https://github.com/GoogleChrome/lighthouse#readme) tests)

### Building the project

1. Fork the ODS repository.
2. Clone your new repository.
3. At the root of the repository, run the following commands:

```shell
# Install the dependencies and link the monorepo.
pnpm install

# Build the different packages.
pnpm build:prod
```

### Running the documentation locally

At the root of the repository, run the following commands:

```shell
# Generate all the needed documentation files.
pnpm doc

# Start the documentation local server.
pnpm docs
```

## Project architecture

ODS is a monorepo project split into multiple sub-projects under the `/packages` directory:
- `docs` is the public documentation.
- `examples` regroups example projects to test some specific behavior (a11y, SSR, bundlers, ...).
- `ods-react` contains the React implementation of the component library.
- `ods-recipes` contains ODS recipe implementations (see [how to contribute](https://github.com/ovh/design-system/blob/master/packages/ods-recipes/README.md)).
- `themes` regroups all the existing ODS themes and the design assets (fonts, design tokens, ...).

## Creating a new component

To create a new component, run the following command at the root of the repository and follow the prompt:

```shell
pnpm new:component
```

This will generate all the component resources and the documentation files in the docs package
(stories in `packages/docs/stories/components/<component-name>/`, documentation page in `packages/docs/src/content/components/<component-name>/documentation.mdx`), and registers the page in the docs navigation (`packages/docs/src/nav/model.ts`).

Keep the generated outline of the documentation page: the `Overview` (with the identity card), `Usage` (with its `Dos & Don'ts`),
`Placement`, `Behavior`, `Variation`, `Navigation` and `Accessibility` sections, in this order (`Placement` and `Variation` are optional).
The documentation build fails when a page misses the identity card, a level-3 `Dos & Don'ts` or a required section, or when the sections
are out of order (see `checkComponentStructure` in `packages/docs/vite-plugin-llms.ts`).

## Working on an existing component

Each component can be run as an autonomous project, so you don't have to build the whole package each time.

All the following implies that you're under the `/packages/ods-react/src/components/<component-name>` directory.

### Component directory overview

All files/directories not detailed underneath should **NOT** be updated and can be ignored.

```text
src/
  components/
    <component-name>/
      <componentName>.scss (only if the component need specific style)
      <ComponentName>.tsx
  contexts/ (if needed)
    use<...>.tsx
  controller/ (if needed)
    <...>.tsx
tests/
  accessibility/
    <component-name>.e2e.ts
    <component>.stories.tsx
  behavior/ (if needed)
    <component-name>.e2e.ts
    <component>.stories.tsx
  controller/ (if needed)
    <...>.spec.ts
  rendering/
    <component-name>.e2e.ts
    <component>.stories.tsx
```

### Dev server

To test how the component renders and behaves, we run a dedicated minimal Storybook that executes all the stories
defined in the src/dev.stories.tsx file.

To start the server, run:
```shell
pnpm start
```

You can add as many stories as needed to help you handle all the use cases of the component.

Please keep in mind that those stories are for dev purposes only; they do not replace actual unit or E2E tests.

### Linters

When you're done, ensure that your codebase follows the linter rules by running:

```shell
pnpm lint:ts
pnpm lint:scss
```

Fix the potential errors, warnings until all commands passes.

### Unit tests

Ensure all functions you add (usually grouped in the controller files) are covered by unit tests.

When you're done, ensure that your tests still pass by running:
```shell
pnpm test:spec
```

### E2e tests

Ensure all rendering/behaviour changes added to the component are covered by e2e tests.

The `accessibility` stories render the component the way its documentation recommends, labels included,
and the `accessibility` e2e suite runs [axe](https://github.com/dequelabs/axe-core) on each of them with `getA11yViolations`,
so that a new violation fails the CI. Add a story there when a change brings a new role, state or overlay,
and assert in the same suite what axe cannot check (keyboard, focus, `aria-*` values).
Until it is fixed, a known defect goes in the `knownIssues` option, for the one rule it breaks, with a comment.

When you're done, ensure that your tests still pass by running:
```shell
pnpm test:e2e
```

### Updating the style

ODS uses [Sass](https://sass-lang.com/) and follows the [BEM](https://getbem.com/) convention.

When adding/updating style, please ensure that:
- a component only refers to style defined in its matching scss file.
- the BEM convention is followed.

If you need to reuse generic style or style from other components (like focus, disabled state, ...),
you can include common mixins defined in the `style` directory.

## Updating documentation

When you're done with the component and all the above pre-requisites, you may have to
update the documentation accordingly, depending on the changes.

### Docs directory overview

All files/directory not detailed underneath should **NOT** be updated and can be ignored.

```text
src/
  content/
    components/
      <component-name>/
        documentation.mdx
    guides/
      <contains more generic information about the whole library>
stories/
  components/
    <component-name>/
      <component-name>.stories.tsx
```

Each component page has three tabs: the Documentation tab renders the `documentation.mdx` file,
while the Examples and Technical Information tabs are generated from the story module and the typedoc data respectively.

If some of your changes impacts how the component behave (in a functional way), please update its `documentation.mdx` file accordingly.

If some of your changes impacts the technical side of the component:
- check that the generated interfaces/definitions are correct (run `pnpm doc` at the root to get the latest data).
- if relevant, add some stories in the `<component-name>.stories.tsx` file; they show up in the Examples tab.

### Pre-rendered pages

`pnpm build` in `packages/docs` writes the HTML of every page (`scripts/prerender.mjs`): a reader gets the page text before
the scripts load, then the scripts hydrate it. The first render in the browser must give the same HTML as the build:

- don't read `window`, `document`, `navigator`, `localStorage` or a media query while rendering or when a module loads:
  read them in an effect, or after `useHydrated()` (`src/nav/useHydrated.ts`).
- for what differs with the viewport, prefer a CSS media query. `useMediaQuery()` is `null` until hydrated: render both forms
  then, and let a CSS media query on the same value hide the other one (`(width > 1000px)` for `(max-width: 1000px)`), or the
  page moves when the scripts load. Test it with `=== true` or `!== false`: `!narrow` takes `null` for `false`, and nothing
  warns about it.
- don't render a value that differs between the build and the browser: `Date.now()`, `Math.random()`, a date or a number
  formatted without an explicit locale.
- once hydrated, keep the elements the HTML holds: a node rendered over (a placeholder swapped for a list) drops the focus of a
  reader who reached it with the keyboard.
- load what a page needs (its MDX, its stories, its data) with `lazyOnce()` and `useLoaded()` (`src/nav/loadOnce.ts`), inside a
  `Suspense` whose fallback is its `DocSkeleton`, and list it in the page's `preload…` function, called from `preloadRoute`
  (`src/routes.tsx`): the browser loads it before hydrating.
- a tool that only works in the browser goes in a `ToolRoute` (`src/routes.tsx`): its HTML is its skeleton.

The build fails on a page that fails to render. `pnpm start` does not hydrate (the dev server renders from an empty page): a
mismatch only shows on the built pages. `node tests/run.mjs prerender` (after `pnpm build`) checks that every page hydrates in
place: it fails on a page error, or on its shell, `main`, `article` or table of contents rendered over. It cannot see an
attribute that differs, nor a smaller part of the page rendered over: React keeps the attribute of the HTML and says nothing in
production. `node tests/perf-first-paint.mjs` measures when a page shows its title, its text and its demos on a slow mobile
profile.

# Code submission

The contributions should be submitted through Github Pull Requests and follow the DCO defined below.

Before submitting your Pull Request:

- make sure all commit messages follows the [conventional commit](https://www.conventionalcommits.org/en/v1.0.0/) rules
- make sure all commits are [signed](https://docs.github.com/en/authentication/managing-commit-signature-verification/signing-commits)
- ensure all the following commands succeed (run at the root of the project):

```shell
pnpm lint
pnpm test:spec:ci
pnpm test:e2e:ci
```

# Licensing for new files

ODS is licensed under a Apache 2 license. Anything
contributed to ODS must be released under this license.

# Developer Certificate of Origin (DCO)

```
To improve tracking of contributions to this project we will use a
process modeled on the modified DCO 1.1 and use a "sign-off" procedure
on patches that are being emailed around or contributed in any other
way.

The sign-off is a simple line at the end of the explanation for the
patch, which certifies that you wrote it or otherwise have the right
to pass it on as an open-source patch.  The rules are pretty simple:
if you can certify the below:

By making a contribution to this project, I certify that:

(a) The contribution was created in whole or in part by me and I have
the right to submit it under the open source license indicated in
the file; or

(b) The contribution is based upon previous work that, to the best of
my knowledge, is covered under an appropriate open source License
and I have the right under that license to submit that work with
modifications, whether created in whole or in part by me, under
the same open source license (unless I am permitted to submit
under a different license), as indicated in the file; or

(c) The contribution was provided directly to me by some other person
who certified (a), (b) or (c) and I have not modified it.

(d) The contribution is made free of any other party's intellectual
property claims or rights.

(e) I understand and agree that this project and the contribution are
public and that a record of the contribution (including all
personal information I submit with it, including my sign-off) is
maintained indefinitely and may be redistributed consistent with
this project or the open source license(s) involved.

then you just add a line saying

    Signed-off-by: Random J Developer <random@example.org>

using your real name (sorry, no pseudonyms or anonymous contributions.)
```
