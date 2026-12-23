import{i as e}from"./rolldown-runtime-COiEfhsA.js";import{t}from"./jsx-runtime-DePvh3-m.js";import{y as n}from"./index-DR-n7r3P.js";var r=e(t());function i(e){let t={code:`code`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...n(),...e.components},{DocLink:i,DownloadLink:a,ExternalLink:s,Heading:c,Message:l,MessageBody:u,MessageIcon:d,Table:f}=t;return i||o(`DocLink`,!0),a||o(`DownloadLink`,!0),s||o(`ExternalLink`,!0),c||o(`Heading`,!0),l||o(`Message`,!0),u||o(`MessageBody`,!0),d||o(`MessageIcon`,!0),f||o(`Table`,!0),(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)(t.p,{children:`This guide covers how to use Tailwind CSS utilities with the OVHcloud Design System (ODS) design tokens.`}),`
`,(0,r.jsxs)(t.p,{children:[`Tailwind CSS is not mandatory: ODS is not based on it, and `,(0,r.jsx)(t.code,{children:`@ovhcloud/ods-react`}),` does not depend on it. `,(0,r.jsx)(t.code,{children:`@ovhcloud/ods-tailwind`}),` is an opt-in package for the apps that use Tailwind CSS v4: it maps the Tailwind utilities to the ODS semantic tokens, so that `,(0,r.jsx)(t.code,{children:`bg-ods-surface-raised`}),` or `,(0,r.jsx)(t.code,{children:`rounded-ods-container`}),` read the same values as the ODS components.`]}),`
`,(0,r.jsx)(c,{label:`Installation`,level:2}),`
`,(0,r.jsxs)(t.p,{children:[(0,r.jsx)(t.code,{children:`@ovhcloud/ods-tailwind`}),` requires Tailwind CSS v4.`]}),`
`,(0,r.jsx)(t.pre,{children:(0,r.jsx)(t.code,{className:`language-bash`,children:`npm install @ovhcloud/ods-tailwind tailwindcss @tailwindcss/vite
`})}),`
`,(0,r.jsx)(t.p,{children:`Add the Tailwind plugin of your bundler, for instance with Vite:`}),`
`,(0,r.jsx)(t.pre,{children:(0,r.jsx)(t.code,{className:`language-typescript`,children:`// vite.config.ts
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
});
`})}),`
`,(0,r.jsxs)(t.p,{children:[`Then import `,(0,r.jsx)(t.code,{children:`@ovhcloud/ods-tailwind`}),` in your stylesheet, followed by the ODS theme. It brings Tailwind CSS itself: do not import `,(0,r.jsx)(t.code,{children:`tailwindcss`}),` again.`]}),`
`,(0,r.jsx)(t.pre,{children:(0,r.jsx)(t.code,{className:`language-css`,children:`/* index.css */
@import '@ovhcloud/ods-tailwind';
@import '@ovhcloud/ods-themes/default/css';
@import '@ovhcloud/ods-themes/default/fonts';
`})}),`
`,(0,r.jsx)(c,{label:`Import order`,level:3}),`
`,(0,r.jsxs)(t.p,{children:[`Import this stylesheet `,(0,r.jsx)(t.strong,{children:`before any ODS theme or component`}),`, as the first import of your entry point, and import the ODS theme from it rather than from JavaScript:`]}),`
`,(0,r.jsx)(t.pre,{children:(0,r.jsx)(t.code,{className:`language-typescript`,children:`// main.tsx
import './index.css';
import { createRoot } from 'react-dom/client';
import { App } from './App';
`})}),`
`,(0,r.jsxs)(l,{dismissible:!1,style:{width:`100%`},children:[(0,r.jsx)(d,{name:`triangle-exclamation`}),(0,r.jsx)(u,{children:(0,r.jsxs)(t.p,{children:[(0,r.jsx)(t.code,{children:`@ovhcloud/ods-tailwind`}),` declares the order of the CSS layers: the Tailwind theme and base, then the ODS layers, then the Tailwind components and utilities. A layer takes its place from the first stylesheet that names it, and the ODS theme and components name the ODS layers too. If either is imported before `,(0,r.jsx)(t.code,{children:`@ovhcloud/ods-tailwind`}),`, the ODS layers land before the Tailwind base styles, which then reset the ODS buttons and headings.`]})})]}),`
`,(0,r.jsxs)(t.p,{children:[`With this order, the ODS styles win over the Tailwind base styles, and your own styles win over the ODS ones: a utility on an ODS component, or a rule of yours in `,(0,r.jsx)(t.code,{children:`@layer components`}),`, where Tailwind puts the styles of your components. Target an ODS element with a class rather than a tag selector there: a `,(0,r.jsx)(t.code,{children:`.card button`}),` rule in `,(0,r.jsx)(t.code,{children:`@layer components`}),` also restyles every ODS button of the card.`]}),`
`,(0,r.jsxs)(t.p,{children:[`For an order that holds whatever the import order, declare it in the `,(0,r.jsx)(t.code,{children:`<head>`}),` of your page, before any stylesheet:`]}),`
`,(0,r.jsx)(t.pre,{children:(0,r.jsx)(t.code,{className:`language-html`,children:`<style>@layer theme, base, ods-quarks, ods-atoms, ods-molecules, ods-organisms, components, utilities;</style>
`})}),`
`,(0,r.jsx)(t.p,{children:`With a Content Security Policy, allow this inline style with its hash or a nonce.`}),`
`,(0,r.jsx)(c,{label:`Without the npm package`,level:3}),`
`,(0,r.jsxs)(t.p,{children:[`The utilities are one CSS file, which you can also download and keep in your project, with no `,(0,r.jsx)(t.code,{children:`@ovhcloud/ods-tailwind`}),` dependency:`]}),`
`,(0,r.jsx)(a,{file:`tailwind/ods-tailwind.theme.css`,type:`CSS`,children:`Download ods-tailwind.theme.css`}),`
`,(0,r.jsxs)(t.p,{children:[`Import it after Tailwind, with the layer order `,(0,r.jsx)(t.code,{children:`@ovhcloud/ods-tailwind`}),` declares (see `,(0,r.jsx)(t.strong,{children:`Import order`}),` above):`]}),`
`,(0,r.jsx)(t.pre,{children:(0,r.jsx)(t.code,{className:`language-css`,children:`/* index.css */
@layer theme, base, ods-quarks, ods-atoms, ods-molecules, ods-organisms, components, utilities;

@import 'tailwindcss';
@import './ods-tailwind.theme.css';
@import '@ovhcloud/ods-themes/default/css';
@import '@ovhcloud/ods-themes/default/fonts';
`})}),`
`,(0,r.jsx)(t.p,{children:`A copy does not follow the ODS updates: take a new one when you update ODS, or prefer the npm package.`}),`
`,(0,r.jsx)(c,{label:`Utilities`,level:2}),`
`,(0,r.jsxs)(t.p,{children:[`Every utility has an `,(0,r.jsx)(t.code,{children:`ods-`}),` prefix, which keeps it apart from the Tailwind defaults (these stay available):`]}),`
`,(0,r.jsxs)(f,{children:[(0,r.jsx)(`thead`,{children:(0,r.jsxs)(`tr`,{children:[(0,r.jsx)(`th`,{scope:`col`,children:`ODS tokens`}),(0,r.jsx)(`th`,{scope:`col`,children:`Utilities`})]})}),(0,r.jsxs)(`tbody`,{children:[(0,r.jsxs)(`tr`,{children:[(0,r.jsx)(`td`,{children:(0,r.jsx)(`code`,{children:`--ods-semantic-color-*`})}),(0,r.jsxs)(`td`,{children:[(0,r.jsx)(`code`,{children:`bg-ods-surface-raised`}),`, `,(0,r.jsx)(`code`,{children:`text-ods-content-heading`}),`, `,(0,r.jsx)(`code`,{children:`border-ods-border-container`}),`, and every other color utility (`,(0,r.jsx)(`code`,{children:`fill-`}),`, `,(0,r.jsx)(`code`,{children:`ring-`}),`, `,(0,r.jsx)(`code`,{children:`outline-`}),`…)`]})]}),(0,r.jsxs)(`tr`,{children:[(0,r.jsx)(`td`,{children:(0,r.jsx)(`code`,{children:`--ods-semantic-size-radius-*`})}),(0,r.jsxs)(`td`,{children:[(0,r.jsx)(`code`,{children:`rounded-ods-control`}),`, `,(0,r.jsx)(`code`,{children:`rounded-ods-container`}),`, `,(0,r.jsx)(`code`,{children:`rounded-ods-pill`})]})]}),(0,r.jsxs)(`tr`,{children:[(0,r.jsx)(`td`,{children:(0,r.jsx)(`code`,{children:`--ods-semantic-shadow-*`})}),(0,r.jsxs)(`td`,{children:[(0,r.jsx)(`code`,{children:`shadow-ods-raised`}),`, `,(0,r.jsx)(`code`,{children:`shadow-ods-overlay`})]})]}),(0,r.jsxs)(`tr`,{children:[(0,r.jsx)(`td`,{children:(0,r.jsx)(`code`,{children:`--ods-semantic-font-family-*`})}),(0,r.jsxs)(`td`,{children:[(0,r.jsx)(`code`,{children:`font-ods-body`}),`, `,(0,r.jsx)(`code`,{children:`font-ods-heading`}),`, `,(0,r.jsx)(`code`,{children:`font-ods-code`})]})]}),(0,r.jsxs)(`tr`,{children:[(0,r.jsx)(`td`,{children:(0,r.jsx)(`code`,{children:`--ods-semantic-font-weight-*`})}),(0,r.jsxs)(`td`,{children:[(0,r.jsx)(`code`,{children:`font-ods-regular`}),`, `,(0,r.jsx)(`code`,{children:`font-ods-semibold`}),`, `,(0,r.jsx)(`code`,{children:`font-ods-bold`})]})]}),(0,r.jsxs)(`tr`,{children:[(0,r.jsx)(`td`,{children:(0,r.jsx)(`code`,{children:`--ods-semantic-size-space-*`})}),(0,r.jsxs)(`td`,{children:[(0,r.jsx)(`code`,{children:`p-ods-inset-inline`}),`, `,(0,r.jsx)(`code`,{children:`gap-ods-gap-group`}),`, `,(0,r.jsx)(`code`,{children:`m-ods-gap-section`}),`, and every other spacing utility`]})]}),(0,r.jsxs)(`tr`,{children:[(0,r.jsxs)(`td`,{children:[(0,r.jsx)(`code`,{children:`--ods-semantic-size-block-size-*`}),`, `,(0,r.jsx)(`code`,{children:`--ods-semantic-size-inline-size-field`})]}),(0,r.jsxs)(`td`,{children:[(0,r.jsx)(`code`,{children:`h-ods-block-md`}),`, `,(0,r.jsx)(`code`,{children:`w-ods-inline-field`})]})]}),(0,r.jsxs)(`tr`,{children:[(0,r.jsx)(`td`,{children:(0,r.jsx)(`code`,{children:`--ods-semantic-motion-easing*`})}),(0,r.jsxs)(`td`,{children:[(0,r.jsx)(`code`,{children:`ease-ods-default`}),`, `,(0,r.jsx)(`code`,{children:`ease-ods-enter`}),`, `,(0,r.jsx)(`code`,{children:`ease-ods-exit`})]})]})]})]}),`
`,(0,r.jsxs)(t.p,{children:[`A utility is named after its token: `,(0,r.jsx)(t.code,{children:`--ods-semantic-color-surface-raised`}),` gives `,(0,r.jsx)(t.code,{children:`bg-ods-surface-raised`}),`, `,(0,r.jsx)(t.code,{children:`--ods-semantic-size-space-gap-group`}),` gives `,(0,r.jsx)(t.code,{children:`gap-ods-gap-group`}),`. See `,(0,r.jsx)(i,{to:`/guides/design-tokens`,children:`Design Tokens`}),` for what each token is for. The palette (`,(0,r.jsx)(t.code,{children:`--ods-palette-*`}),`) is not mapped: use the semantic tokens, the ones a theme re-points.`]}),`
`,(0,r.jsx)(t.pre,{children:(0,r.jsx)(t.code,{className:`language-tsx`,children:`import { BADGE_STATUS, Badge, TEXT_PRESET, Text } from '@ovhcloud/ods-react';

function Summary() {
  return (
    <section className="flex flex-col gap-ods-gap-block rounded-ods-container border border-ods-border-container bg-ods-surface-raised p-ods-gap-group">
      <Text preset={ TEXT_PRESET.heading3 }>Your order</Text>
      <Badge status={ BADGE_STATUS.success }>Ready</Badge>
    </section>
  );
}
`})}),`
`,(0,r.jsxs)(t.p,{children:[`On a solid ground, use the content token made for it: `,(0,r.jsx)(t.code,{children:`bg-ods-surface-brand`}),` goes with `,(0,r.jsx)(t.code,{children:`text-ods-content-on-brand-solid`}),`. `,(0,r.jsx)(t.code,{children:`bg-ods-brand`}),` is the brand color of the logo, not a surface.`]}),`
`,(0,r.jsx)(t.p,{children:`The page font is the ODS body font, and the monospace font the ODS code font: the Tailwind base styles set them on the page, so the ODS components and their overlays (Modal, Popover, Tooltip…) inherit them with no class.`}),`
`,(0,r.jsxs)(t.p,{children:[`The tokens Tailwind has no theme for are not mapped. Read them with the variable shorthand: `,(0,r.jsx)(t.code,{children:`z-(--ods-semantic-z-index-modal)`}),`, `,(0,r.jsx)(t.code,{children:`opacity-(--ods-semantic-opacity-disabled)`}),`, `,(0,r.jsx)(t.code,{children:`duration-(--ods-semantic-motion-duration-fast)`}),`.`]}),`
`,(0,r.jsx)(c,{label:`Themes`,level:2}),`
`,(0,r.jsxs)(t.p,{children:[`The utilities read the ODS tokens (`,(0,r.jsx)(t.code,{children:`var(--ods-semantic-…)`}),`), never their values. The same classes follow the theme the page loads, dark themes included, with no Tailwind configuration: load another theme, or switch themes as `,(0,r.jsx)(i,{to:`/guides/themes`,children:`Themes`}),` explains, and they change with it.`]}),`
`,(0,r.jsxs)(t.p,{children:[`Import another theme instead of the default one, after `,(0,r.jsx)(t.code,{children:`@ovhcloud/ods-tailwind`}),`. A theme is complete: import only one, with the fonts it names.`]}),`
`,(0,r.jsx)(t.pre,{children:(0,r.jsx)(t.code,{className:`language-css`,children:`/* index.css, with the Blue Jeans dark theme */
@import '@ovhcloud/ods-tailwind';
@import '@ovhcloud/ods-themes/blue-jeans-dark/css';
@import '@ovhcloud/ods-themes/default/fonts';
`})}),`
`,(0,r.jsx)(t.p,{children:`To follow the system setting with no JavaScript, condition each mode on it, so that only one applies:`}),`
`,(0,r.jsx)(t.pre,{children:(0,r.jsx)(t.code,{className:`language-css`,children:`@import '@ovhcloud/ods-tailwind';
@import '@ovhcloud/ods-themes/default/css' (prefers-color-scheme: light);
@import '@ovhcloud/ods-themes/aluminium-dark/css' (prefers-color-scheme: dark);
@import '@ovhcloud/ods-themes/default/fonts';
`})}),`
`,(0,r.jsxs)(t.p,{children:[`A theme switched from your code, as `,(0,r.jsx)(i,{to:`/guides/themes`,children:`Themes`}),` does it with a `,(0,r.jsx)(t.code,{children:`<link>`}),` in the `,(0,r.jsx)(t.code,{children:`<head>`}),`, is loaded outside `,(0,r.jsx)(t.code,{children:`@ovhcloud/ods-tailwind`}),`: declare the layer order first in the `,(0,r.jsx)(t.code,{children:`<head>`}),`, before that `,(0,r.jsx)(t.code,{children:`<link>`}),` (see `,(0,r.jsx)(t.strong,{children:`Import order`}),`), or the theme sets it and the Tailwind base styles reset the ODS components.`]}),`
`,(0,r.jsx)(t.pre,{children:(0,r.jsx)(t.code,{className:`language-html`,children:`<style>@layer theme, base, ods-quarks, ods-atoms, ods-molecules, ods-organisms, components, utilities;</style>
<link rel="stylesheet" id="ods-theme">
`})}),`
`,(0,r.jsx)(c,{label:`The dark variant`,level:3}),`
`,(0,r.jsxs)(t.p,{children:[`If your own classes use the `,(0,r.jsx)(t.code,{children:`dark:`}),` variant, make it follow the same switch as the ODS dark theme. By default, it follows the color scheme of the operating system, as a dark theme loaded with `,(0,r.jsx)(t.code,{children:`(prefers-color-scheme: dark)`}),` does. If your code swaps the light and dark themes, also set an attribute of your own on `,(0,r.jsx)(t.code,{children:`<html>`}),`, `,(0,r.jsx)(t.code,{children:`data-dark`}),` for instance, and point the variant at it:`]}),`
`,(0,r.jsx)(t.pre,{children:(0,r.jsx)(t.code,{className:`language-css`,children:`/* Tailwind CSS v4, in index.css */
@custom-variant dark (&:where([data-dark], [data-dark] *));
`})}),`
`,(0,r.jsx)(t.pre,{children:(0,r.jsx)(t.code,{className:`language-js`,children:`// Tailwind CSS v3.4.1 or later, in tailwind.config.js (before 3.4.1: ['class', '[data-dark]'])
module.exports = {
  darkMode: ['selector', '[data-dark]'],
  // …
};
`})}),`
`,(0,r.jsxs)(t.p,{children:[`ODS itself reads no attribute: `,(0,r.jsx)(t.code,{children:`data-dark`}),` only drives your `,(0,r.jsx)(t.code,{children:`dark:`}),` classes.`]}),`
`,(0,r.jsx)(c,{label:`Without the layer order`,level:3}),`
`,(0,r.jsxs)(t.p,{children:[`If your app already sets its own Tailwind entry point and layer order, import only the utilities, after Tailwind, and after any reset of a namespace (`,(0,r.jsx)(t.code,{children:`--color-*: initial`}),`), which would clear the ODS utilities too:`]}),`
`,(0,r.jsx)(t.pre,{children:(0,r.jsx)(t.code,{className:`language-css`,children:`@import 'tailwindcss';
@import '@ovhcloud/ods-tailwind/theme.css';
`})}),`
`,(0,r.jsxs)(t.p,{children:[`Then keep the ODS layers (`,(0,r.jsx)(t.code,{children:`ods-quarks`}),`, `,(0,r.jsx)(t.code,{children:`ods-atoms`}),`, `,(0,r.jsx)(t.code,{children:`ods-molecules`}),`, `,(0,r.jsx)(t.code,{children:`ods-organisms`}),`) after the Tailwind `,(0,r.jsx)(t.code,{children:`base`}),` layer and before `,(0,r.jsx)(t.code,{children:`components`}),` in your own `,(0,r.jsx)(t.code,{children:`@layer`}),` statement.`]}),`
`,(0,r.jsx)(c,{label:`Tailwind CSS v3`,level:2}),`
`,(0,r.jsxs)(t.p,{children:[(0,r.jsx)(t.code,{children:`@ovhcloud/ods-tailwind`}),` requires Tailwind CSS v4. With Tailwind CSS v3, use the ODS preset: it gives the same utilities, under the same names (`,(0,r.jsx)(t.code,{children:`bg-ods-surface-raised`}),`, `,(0,r.jsx)(t.code,{children:`rounded-ods-container`}),`, `,(0,r.jsx)(t.code,{children:`p-ods-inset-inline`}),`…), and sets the ODS fonts on the page.`]}),`
`,(0,r.jsx)(a,{file:`tailwind/ods-tailwind.preset.cjs`,type:`JavaScript`,children:`Download ods-tailwind.preset.cjs`}),`
`,(0,r.jsxs)(t.p,{children:[`Save it in your project, next to your `,(0,r.jsx)(t.code,{children:`tailwind.config.js`}),`, and add it to the `,(0,r.jsx)(t.code,{children:`presets`}),` of your configuration. A preset merges with your own theme, where copying its entries or spreading it would lose them as soon as your configuration has a `,(0,r.jsx)(t.code,{children:`theme`}),` of its own:`]}),`
`,(0,r.jsx)(t.pre,{children:(0,r.jsx)(t.code,{className:`language-js`,children:`// tailwind.config.js
module.exports = {
  presets: [require('./ods-tailwind.preset.cjs')],
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
};
`})}),`
`,(0,r.jsxs)(t.p,{children:[`In an ES module configuration, `,(0,r.jsx)(t.code,{children:`import odsPreset from './ods-tailwind.preset.cjs'`}),` works too. Take a new copy of the preset when you update ODS: it follows the tokens of its version.`]}),`
`,(0,r.jsx)(t.p,{children:`An excerpt of it:`}),`
`,(0,r.jsx)(t.pre,{children:(0,r.jsx)(t.code,{className:`language-js`,children:`module.exports = {
  theme: {
    extend: {
      borderRadius: {
        'ods-container': 'var(--ods-semantic-size-radius-container)',
        'ods-control': 'var(--ods-semantic-size-radius-control)',
        // …
      },
      colors: {
        'ods-border-container': 'var(--ods-semantic-color-border-container)',
        'ods-content-heading': 'var(--ods-semantic-color-content-heading)',
        'ods-surface-raised': 'var(--ods-semantic-color-surface-raised)',
        // …
      },
      fontFamily: {
        sans: 'var(--ods-semantic-font-family-body)',
        mono: 'var(--ods-semantic-font-family-code)',
        'ods-body': 'var(--ods-semantic-font-family-body)',
        // …
      },
      // …
    },
  },
};
`})}),`
`,(0,r.jsx)(c,{label:`The base styles in Tailwind CSS v3`,level:3}),`
`,(0,r.jsx)(t.p,{children:`The Tailwind CSS v3 base styles are not in a cascade layer: as they are, they win over the ODS styles, which are, and reset the ODS buttons and headings. Put them in a layer of your own, before the ODS layers, in your stylesheet:`}),`
`,(0,r.jsx)(t.pre,{children:(0,r.jsx)(t.code,{className:`language-css`,children:`/* index.css */
@layer tw-base {
  @tailwind base;
}
@tailwind components;
@tailwind utilities;
`})}),`
`,(0,r.jsxs)(t.p,{children:[`Name this layer anything but `,(0,r.jsx)(t.code,{children:`base`}),`, `,(0,r.jsx)(t.code,{children:`components`}),` or `,(0,r.jsx)(t.code,{children:`utilities`}),`, which Tailwind CSS v3 reads as its own directives. The ODS theme and components name the ODS layers too, and a layer takes its place from the first stylesheet that names it: declare the order in the `,(0,r.jsx)(t.code,{children:`<head>`}),` of your page, before any stylesheet, so that it holds whatever the import order:`]}),`
`,(0,r.jsx)(t.pre,{children:(0,r.jsx)(t.code,{className:`language-html`,children:`<style>@layer tw-base, ods-quarks, ods-atoms, ods-molecules, ods-organisms;</style>
`})}),`
`,(0,r.jsxs)(t.p,{children:[`With a Content Security Policy, allow this inline style with its hash or a nonce. Or put the same statement at the top of your stylesheet, before `,(0,r.jsx)(t.code,{children:`@layer tw-base`}),`, and import that stylesheet before any ODS theme or component, as in v4 (see `,(0,r.jsx)(t.strong,{children:`Import order`}),`).`]}),`
`,(0,r.jsxs)(t.p,{children:[`The ODS styles then win over the Tailwind base styles, and your utilities, outside any layer, over the ODS styles. Keep the base styles: the `,(0,r.jsx)(t.code,{children:`border`}),` utility, for instance, relies on them for its style.`]}),`
`,(0,r.jsxs)(t.p,{children:[`The opacity modifiers (`,(0,r.jsx)(t.code,{children:`bg-ods-surface-raised/50`}),`) give no style in v3, as the colors are CSS variables.`]}),`
`,(0,r.jsx)(c,{label:`Recipes`,level:2}),`
`,(0,r.jsxs)(t.p,{children:[`Some `,(0,r.jsx)(i,{to:`/recipes/components`,children:`recipes`}),` also come in Tailwind CSS, as `,(0,r.jsx)(t.code,{children:`DashboardCard.Tailwind`}),` for instance. These variants ship their classes, not their CSS: your Tailwind build generates it. Tailwind does not scan `,(0,r.jsx)(t.code,{children:`node_modules`}),`, so when you render them from `,(0,r.jsx)(t.code,{children:`@ovhcloud/ods-recipes`}),`, add the package to the files it scans, or they render with no layout of their own (no padding, gap or grid):`]}),`
`,(0,r.jsx)(t.pre,{children:(0,r.jsx)(t.code,{className:`language-css`,children:`/* Tailwind CSS v4, in src/index.css */
@import '@ovhcloud/ods-tailwind';
@import '@ovhcloud/ods-themes/default/css';
@import '@ovhcloud/ods-themes/default/fonts';

/* Relative to this stylesheet */
@source '../node_modules/@ovhcloud/ods-recipes/dist';
`})}),`
`,(0,r.jsx)(t.pre,{children:(0,r.jsx)(t.code,{className:`language-js`,children:`// Tailwind CSS v3, in tailwind.config.js
module.exports = {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
    './node_modules/@ovhcloud/ods-recipes/dist/**/*.js',
  ],
  // …
};
`})}),`
`,(0,r.jsx)(c,{label:`Integration with IDEs`,level:2}),`
`,(0,r.jsxs)(t.p,{children:[`In VS Code, install the `,(0,r.jsx)(s,{href:`https://marketplace.visualstudio.com/items?itemName=bradlc.vscode-tailwindcss`,children:`Tailwind CSS IntelliSense`}),` extension: the `,(0,r.jsx)(t.code,{children:`ods-*`}),` classes complete from your CSS file (v4) or your configuration (v3). In Tailwind CSS v4, if the extension does not find your CSS file, point its `,(0,r.jsx)(t.code,{children:`tailwindCSS.experimental.configFile`}),` setting at it. JetBrains IDEs complete them with no setup.`]}),`
`,(0,r.jsx)(c,{label:`Resources`,level:2}),`
`,(0,r.jsxs)(t.ul,{children:[`
`,(0,r.jsxs)(t.li,{children:[`
`,(0,r.jsx)(s,{href:`https://tailwindcss.com/docs/theme`,children:`Tailwind CSS theme variables`}),`
`]}),`
`,(0,r.jsxs)(t.li,{children:[`
`,(0,r.jsx)(s,{href:`https://tailwindcss.com/docs/upgrade-guide`,children:`Tailwind CSS v4 upgrade guide`}),`
`]}),`
`,(0,r.jsxs)(t.li,{children:[`
`,(0,r.jsx)(i,{to:`/guides/themes`,children:`ODS Themes`}),`
`]}),`
`,(0,r.jsxs)(t.li,{children:[`
`,(0,r.jsx)(i,{to:`/guides/design-tokens`,children:`ODS Design Tokens`}),`
`]}),`
`]})]})}function a(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(i,{...e})}):i(e)}function o(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{a as default};