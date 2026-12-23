import{i as e}from"./rolldown-runtime-COiEfhsA.js";import{t}from"./jsx-runtime-DePvh3-m.js";import{y as n}from"./index-DR-n7r3P.js";var r=e(t());function i(e){let t={code:`code`,em:`em`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...n(),...e.components},{DocLink:i,Heading:a}=t;return i||o(`DocLink`,!0),a||o(`Heading`,!0),(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)(t.p,{children:(0,r.jsxs)(t.em,{children:[`Release notes of the current major version, v20. Earlier versions are listed under `,(0,r.jsx)(i,{to:`/guides/whats-new-v19`,children:`What's new in previous versions`}),`; the `,(0,r.jsx)(i,{to:`/guides/changelog`,children:`Changelog`}),` lists every change.`]})}),`
`,(0,r.jsx)(a,{label:`v20.1.0`,level:2}),`
`,(0,r.jsx)(a,{label:`Behavior changes`,level:3}),`
`,(0,r.jsx)(t.p,{children:`The API has no breaking change, but these fixes change what an application receives, styles or tests. Check them before you upgrade.`}),`
`,(0,r.jsx)(t.p,{children:(0,r.jsx)(t.strong,{children:`ButtonGroup`})}),`
`,(0,r.jsxs)(t.ul,{children:[`
`,(0,r.jsx)(t.li,{children:`In single selection mode, pressing the checked button again no longer unchecks it.`}),`
`]}),`
`,(0,r.jsx)(t.p,{children:(0,r.jsx)(t.strong,{children:`Combobox`})}),`
`,(0,r.jsxs)(t.ul,{children:[`
`,(0,r.jsxs)(t.li,{children:[`With a `,(0,r.jsx)(t.code,{children:`name`}),`, a form receives the values of the selected options instead of the text of the input. Text typed without selecting an option is no longer submitted.`]}),`
`,(0,r.jsxs)(t.li,{children:[(0,r.jsx)(t.code,{children:`aria-selected="true"`}),` marks the selected option. The option highlighted by the keyboard or the pointer carries `,(0,r.jsx)(t.code,{children:`data-highlighted`}),` instead.`]}),`
`,(0,r.jsx)(t.li,{children:`Pressing Enter on the exact label of an option selects it and, in single selection mode, erasing the whole text deselects the option.`}),`
`,(0,r.jsxs)(t.li,{children:[`The `,(0,r.jsx)(i,{to:`/guides/migration-19-to-20`,children:`Migration 19.x to 20.x`}),` guide details what to change in your code.`]}),`
`]}),`
`,(0,r.jsx)(t.p,{children:(0,r.jsx)(t.strong,{children:`DataTable`})}),`
`,(0,r.jsxs)(t.ul,{children:[`
`,(0,r.jsxs)(t.li,{children:[`The selection checkboxes, radios and column have an accessible name: the text content of a selectable row now starts with "Select row". An object typed `,(0,r.jsx)(t.code,{children:`Record<DATA_TABLE_I18N, string>`}),` needs the new keys `,(0,r.jsx)(t.code,{children:`selectAllRows`}),`, `,(0,r.jsx)(t.code,{children:`selectRow`}),` and `,(0,r.jsx)(t.code,{children:`selectionColumn`}),`.`]}),`
`]}),`
`,(0,r.jsx)(t.p,{children:(0,r.jsx)(t.strong,{children:`Datepicker`})}),`
`,(0,r.jsxs)(t.ul,{children:[`
`,(0,r.jsxs)(t.li,{children:[`The date given to `,(0,r.jsx)(t.code,{children:`onValueChange`}),` and `,(0,r.jsx)(t.code,{children:`dateFormatter`}),` is the picked day at midnight in the local time zone, instead of midnight in Paris.`]}),`
`,(0,r.jsxs)(t.li,{children:[`Without `,(0,r.jsx)(t.code,{children:`locale`}),`, the dates and the input format follow the browser language when ODS supports it, and English otherwise.`]}),`
`]}),`
`,(0,r.jsx)(t.p,{children:(0,r.jsx)(t.strong,{children:`Select`})}),`
`,(0,r.jsxs)(t.ul,{children:[`
`,(0,r.jsx)(t.li,{children:`The options of a disabled group are disabled: they can no longer be selected, and a form no longer submits them.`}),`
`]}),`
`,(0,r.jsx)(a,{label:`New components`,level:3}),`
`,(0,r.jsx)(t.p,{children:(0,r.jsx)(t.strong,{children:`SkipLink`})}),`
`,(0,r.jsxs)(t.p,{children:[(0,r.jsx)(i,{to:`/components/skip-link`,children:`See Documentation`}),`.`]}),`
`,(0,r.jsx)(t.p,{children:(0,r.jsx)(t.strong,{children:`VisuallyHidden`})}),`
`,(0,r.jsxs)(t.p,{children:[(0,r.jsx)(i,{to:`/components/visually-hidden`,children:`See Documentation`}),`.`]}),`
`,(0,r.jsx)(a,{label:`New recipes`,level:3}),`
`,(0,r.jsx)(t.p,{children:(0,r.jsx)(t.strong,{children:`Checkbox Tile Group`})}),`
`,(0,r.jsxs)(t.p,{children:[(0,r.jsx)(i,{to:`/recipes/checkbox-tile-group`,children:`See Recipe`}),`.`]}),`
`,(0,r.jsx)(t.p,{children:(0,r.jsx)(t.strong,{children:`Password Field`})}),`
`,(0,r.jsxs)(t.p,{children:[(0,r.jsx)(i,{to:`/recipes/password-field`,children:`See Recipe`}),`.`]}),`
`,(0,r.jsx)(t.p,{children:(0,r.jsx)(t.strong,{children:`Radio Tile Group`})}),`
`,(0,r.jsxs)(t.p,{children:[(0,r.jsx)(i,{to:`/recipes/radio-tile-group`,children:`See Recipe`}),`.`]}),`
`,(0,r.jsx)(a,{label:`Feature updates`,level:3}),`
`,(0,r.jsx)(t.p,{children:(0,r.jsx)(t.strong,{children:`Themes`})}),`
`,(0,r.jsxs)(t.ul,{children:[`
`,(0,r.jsxs)(t.li,{children:[`New White label theme, a neutral look with no OVHcloud brand color, and its dark mode: `,(0,r.jsx)(t.code,{children:`@ovhcloud/ods-themes/white-label/css`}),` and `,(0,r.jsx)(t.code,{children:`@ovhcloud/ods-themes/white-label-dark/css`}),`. See `,(0,r.jsx)(i,{to:`/guides/themes`,children:`Themes`}),`.`]}),`
`]}),`
`,(0,r.jsx)(t.p,{children:(0,r.jsx)(t.strong,{children:`Tailwind CSS`})}),`
`,(0,r.jsxs)(t.ul,{children:[`
`,(0,r.jsxs)(t.li,{children:[`New preset for Tailwind CSS v3, to download from the documentation: it gives the same utilities as `,(0,r.jsx)(t.code,{children:`@ovhcloud/ods-tailwind`}),`, which requires Tailwind CSS v4. See `,(0,r.jsx)(i,{to:`/guides/tailwind`,children:`Tailwind CSS Integration`}),`.`]}),`
`]}),`
`,(0,r.jsx)(t.p,{children:(0,r.jsx)(t.strong,{children:`Breadcrumb`})}),`
`,(0,r.jsxs)(t.ul,{children:[`
`,(0,r.jsx)(t.li,{children:`The navigation has a translated accessible name by default.`}),`
`]}),`
`,(0,r.jsx)(t.p,{children:(0,r.jsx)(t.strong,{children:`Datepicker`})}),`
`,(0,r.jsxs)(t.ul,{children:[`
`,(0,r.jsxs)(t.li,{children:[`The names of the calendar, its buttons and its grids follow the locale. They can be overridden with the new `,(0,r.jsx)(t.code,{children:`DATEPICKER_I18N`}),` keys of the `,(0,r.jsx)(t.code,{children:`i18n`}),` attribute.`]}),`
`]}),`
`,(0,r.jsx)(t.p,{children:(0,r.jsx)(t.strong,{children:`@ovhcloud/ods-migrate`})}),`
`,(0,r.jsxs)(t.ul,{children:[`
`,(0,r.jsxs)(t.li,{children:[`The Tailwind CSS key `,(0,r.jsx)(t.code,{children:`ods-border-radius-lg`}),` is renamed to `,(0,r.jsx)(t.code,{children:`ods-pill`}),` automatically.`]}),`
`,(0,r.jsx)(t.li,{children:`An internal error writes a report, without your source code, and gives a link to open an issue.`}),`
`]}),`
`,(0,r.jsx)(a,{label:`Bug fixes`,level:3}),`
`,(0,r.jsx)(t.p,{children:(0,r.jsxs)(t.strong,{children:[`Components with an `,(0,r.jsx)(t.code,{children:`asChild`}),` trigger`]})}),`
`,(0,r.jsxs)(t.ul,{children:[`
`,(0,r.jsxs)(t.li,{children:[`The trigger keeps its behavior when its child has its own event handler, and both receive their `,(0,r.jsx)(t.code,{children:`ref`}),`.`]}),`
`]}),`
`,(0,r.jsx)(t.p,{children:(0,r.jsx)(t.strong,{children:`Accordion`})}),`
`,(0,r.jsxs)(t.ul,{children:[`
`,(0,r.jsxs)(t.li,{children:[`The trigger no longer renders a `,(0,r.jsx)(t.code,{children:`div`}),` inside its `,(0,r.jsx)(t.code,{children:`button`}),`, which is invalid HTML.`]}),`
`]}),`
`,(0,r.jsx)(t.p,{children:(0,r.jsx)(t.strong,{children:`Cart`})}),`
`,(0,r.jsxs)(t.ul,{children:[`
`,(0,r.jsx)(t.li,{children:`Each remove button is named after its product.`}),`
`,(0,r.jsx)(t.li,{children:`Screen readers announce the total when it changes.`}),`
`]}),`
`,(0,r.jsx)(t.p,{children:(0,r.jsx)(t.strong,{children:`Checkbox`})}),`
`,(0,r.jsxs)(t.ul,{children:[`
`,(0,r.jsx)(t.li,{children:`In a FormField, the label names the group and each checkbox keeps its own id.`}),`
`]}),`
`,(0,r.jsx)(t.p,{children:(0,r.jsx)(t.strong,{children:`Checkbox, FileUpload and Toggle`})}),`
`,(0,r.jsxs)(t.ul,{children:[`
`,(0,r.jsx)(t.li,{children:`The hidden native input no longer makes the page taller and scrollable.`}),`
`]}),`
`,(0,r.jsx)(t.p,{children:(0,r.jsx)(t.strong,{children:`Clipboard and Code`})}),`
`,(0,r.jsxs)(t.ul,{children:[`
`,(0,r.jsx)(t.li,{children:`Screen readers announce a successful copy.`}),`
`]}),`
`,(0,r.jsx)(t.p,{children:(0,r.jsx)(t.strong,{children:`Code`})}),`
`,(0,r.jsxs)(t.ul,{children:[`
`,(0,r.jsxs)(t.li,{children:[`The Tailwind CSS v3 build of an application that imports `,(0,r.jsx)(t.code,{children:`@ovhcloud/ods-react`}),` no longer fails on `,(0,r.jsx)(t.code,{children:`@layer base`}),`.`]}),`
`]}),`
`,(0,r.jsx)(t.p,{children:(0,r.jsx)(t.strong,{children:`Command`})}),`
`,(0,r.jsxs)(t.ul,{children:[`
`,(0,r.jsx)(t.li,{children:`The shadow follows the visible box when the list shrinks.`}),`
`]}),`
`,(0,r.jsx)(t.p,{children:(0,r.jsx)(t.strong,{children:`Datepicker`})}),`
`,(0,r.jsxs)(t.ul,{children:[`
`,(0,r.jsxs)(t.li,{children:[(0,r.jsx)(t.code,{children:`disabledWeekDays`}),` disables the right days in the time zones west of Paris.`]}),`
`,(0,r.jsxs)(t.li,{children:[`The `,(0,r.jsx)(t.code,{children:`invalid`}),` attribute marks the input as invalid for assistive technologies.`]}),`
`,(0,r.jsxs)(t.li,{children:[`A regional locale, such as `,(0,r.jsx)(t.code,{children:`fr-FR`}),`, translates the calendar.`]}),`
`,(0,r.jsx)(t.li,{children:`The days outside the month have a sufficient contrast.`}),`
`]}),`
`,(0,r.jsx)(t.p,{children:(0,r.jsx)(t.strong,{children:`Divider`})}),`
`,(0,r.jsxs)(t.ul,{children:[`
`,(0,r.jsx)(t.li,{children:`A vertical divider exposes its orientation.`}),`
`]}),`
`,(0,r.jsx)(t.p,{children:(0,r.jsx)(t.strong,{children:`Editable`})}),`
`,(0,r.jsxs)(t.ul,{children:[`
`,(0,r.jsxs)(t.li,{children:[(0,r.jsx)(t.code,{children:`onEditChange`}),` is called once per change, and the field closes when it is controlled.`]}),`
`,(0,r.jsx)(t.li,{children:`The triggers and the display keep their behavior when they have their own event handler.`}),`
`]}),`
`,(0,r.jsx)(t.p,{children:(0,r.jsx)(t.strong,{children:`FileThumbnail and Range`})}),`
`,(0,r.jsxs)(t.ul,{children:[`
`,(0,r.jsx)(t.li,{children:`The disabled state is exposed to assistive technologies.`}),`
`]}),`
`,(0,r.jsx)(t.p,{children:(0,r.jsx)(t.strong,{children:`FileUpload`})}),`
`,(0,r.jsxs)(t.ul,{children:[`
`,(0,r.jsx)(t.li,{children:`In a FormField, the label, the helper and the error name and describe the trigger.`}),`
`]}),`
`,(0,r.jsx)(t.p,{children:(0,r.jsx)(t.strong,{children:`Input`})}),`
`,(0,r.jsxs)(t.ul,{children:[`
`,(0,r.jsx)(t.li,{children:`A field with actions no longer exposes an unnamed group.`}),`
`]}),`
`,(0,r.jsx)(t.p,{children:(0,r.jsx)(t.strong,{children:`Link and Breadcrumb`})}),`
`,(0,r.jsxs)(t.ul,{children:[`
`,(0,r.jsxs)(t.li,{children:[`The published types compile with `,(0,r.jsx)(t.code,{children:`skipLibCheck`}),` off.`]}),`
`]}),`
`,(0,r.jsx)(t.p,{children:(0,r.jsx)(t.strong,{children:`MessageBubble`})}),`
`,(0,r.jsxs)(t.ul,{children:[`
`,(0,r.jsx)(t.li,{children:`The error text has a sufficient contrast.`}),`
`]}),`
`,(0,r.jsx)(t.p,{children:(0,r.jsx)(t.strong,{children:`PhoneNumber`})}),`
`,(0,r.jsxs)(t.ul,{children:[`
`,(0,r.jsx)(t.li,{children:`The server and the browser render the same country at hydration.`}),`
`,(0,r.jsx)(t.li,{children:`A locale that the browser cannot parse no longer throws an error.`}),`
`]}),`
`,(0,r.jsx)(t.p,{children:(0,r.jsx)(t.strong,{children:`QueryFilter`})}),`
`,(0,r.jsxs)(t.ul,{children:[`
`,(0,r.jsxs)(t.li,{children:[`The clear button still clears the tags when it has its own `,(0,r.jsx)(t.code,{children:`onClick`}),`.`]}),`
`]}),`
`,(0,r.jsx)(t.p,{children:(0,r.jsx)(t.strong,{children:`Select`})}),`
`,(0,r.jsxs)(t.ul,{children:[`
`,(0,r.jsx)(t.li,{children:`With a multiple selection, the options no longer hold an unnamed checkbox for screen readers.`}),`
`]}),`
`,(0,r.jsx)(t.p,{children:(0,r.jsx)(t.strong,{children:`Timepicker`})}),`
`,(0,r.jsxs)(t.ul,{children:[`
`,(0,r.jsx)(t.li,{children:`The server and the browser select the same time zone at hydration, and the browser time zone is matched exactly.`}),`
`,(0,r.jsxs)(t.li,{children:[`A new `,(0,r.jsx)(t.code,{children:`timezone`}),` value replaces the time zone picked by the user.`]}),`
`]}),`
`,(0,r.jsx)(t.p,{children:(0,r.jsx)(t.strong,{children:`Toggle`})}),`
`,(0,r.jsxs)(t.ul,{children:[`
`,(0,r.jsx)(t.li,{children:`A click on the label of its FormField toggles it.`}),`
`]}),`
`,(0,r.jsx)(t.p,{children:(0,r.jsx)(t.strong,{children:`Tooltip`})}),`
`,(0,r.jsxs)(t.ul,{children:[`
`,(0,r.jsxs)(t.li,{children:[`The trigger keeps its description when TooltipContent has an `,(0,r.jsx)(t.code,{children:`id`}),`.`]}),`
`]}),`
`,(0,r.jsx)(t.p,{children:(0,r.jsx)(t.strong,{children:`TreeView`})}),`
`,(0,r.jsxs)(t.ul,{children:[`
`,(0,r.jsxs)(t.li,{children:[`The tree takes its name and description from its FormField and its `,(0,r.jsx)(t.code,{children:`aria-*`}),` attributes.`]}),`
`]}),`
`,(0,r.jsx)(a,{label:`Documentation improvements`,level:3}),`
`,(0,r.jsxs)(t.ul,{children:[`
`,(0,r.jsx)(t.li,{children:`The text of every page shows before the scripts load.`}),`
`,(0,r.jsx)(t.li,{children:`The recipe gallery can be filtered by tag.`}),`
`,(0,r.jsxs)(t.li,{children:[`A new `,(0,r.jsx)(i,{to:`/website/components`,children:`Website`}),` section presents the sections built with ODS for the OVHcloud websites: Rich Text, Hero, Faq and Text Media. They are not published on npm.`]}),`
`]}),`
`,(0,r.jsx)(a,{label:`v20.0.0`,level:2}),`
`,(0,r.jsxs)(t.p,{children:[`v20 has breaking changes in the component API and in the theme. Follow the `,(0,r.jsx)(i,{to:`/guides/migration-19-to-20`,children:`Migration 19.x to 20.x`}),` guide before you upgrade: run `,(0,r.jsx)(t.code,{children:`npx @ovhcloud/ods-migrate .`}),` first, it applies most of the guide to your code.`]}),`
`,(0,r.jsx)(a,{label:`Project changes`,level:3}),`
`,(0,r.jsxs)(t.ul,{children:[`
`,(0,r.jsxs)(t.li,{children:[(0,r.jsx)(t.strong,{children:`React 19`}),` is supported. React 18 keeps working, on a best-effort basis: the peer dependency range is unchanged, but the continuous integration only tests React 19.`]}),`
`,(0,r.jsxs)(t.li,{children:[(0,r.jsx)(t.strong,{children:`Themes`}),` are rebuilt on a semantic layer of tokens, and the default theme gets a new, neutral look. Four themes are shipped, each as one complete stylesheet: the default theme (Aluminium), its dark mode, Blue Jeans (the OVHcloud look) and its dark mode. See `,(0,r.jsx)(i,{to:`/guides/themes`,children:`Themes`}),`.`]}),`
`,(0,r.jsxs)(t.li,{children:[(0,r.jsx)(t.strong,{children:`Documentation`}),` moves from Storybook to a new documentation website, published as `,(0,r.jsx)(t.code,{children:`@ovhcloud/ods-docs`}),` in place of `,(0,r.jsx)(t.code,{children:`@ovhcloud/ods-storybook`}),`.`]}),`
`,(0,r.jsxs)(t.li,{children:[(0,r.jsx)(t.strong,{children:`APIs deprecated in v19 are removed`}),`, the Switch component among them. The `,(0,r.jsx)(t.code,{children:`color`}),` prop is removed too, in favor of `,(0,r.jsx)(t.code,{children:`status`}),` where the component has one.`]}),`
`]}),`
`,(0,r.jsx)(a,{label:`New packages`,level:3}),`
`,(0,r.jsx)(t.p,{children:(0,r.jsx)(t.strong,{children:`@ovhcloud/ods-migrate`})}),`
`,(0,r.jsxs)(t.p,{children:[`Moves the code of an app from ODS v19 to v20: a command that rewrites what has a v20 equivalent and marks what needs a decision, with ESLint and stylelint rules for what is left. `,(0,r.jsx)(i,{to:`/guides/migration-19-to-20`,children:`See Documentation`}),`.`]}),`
`,(0,r.jsx)(t.p,{children:(0,r.jsx)(t.strong,{children:`@ovhcloud/ods-mcp`})}),`
`,(0,r.jsxs)(t.p,{children:[`An MCP server that gives AI assistants access to the ODS documentation. `,(0,r.jsx)(i,{to:`/guides/mcp-server`,children:`See Documentation`}),`.`]}),`
`,(0,r.jsx)(t.p,{children:(0,r.jsx)(t.strong,{children:`@ovhcloud/ods-tailwind`})}),`
`,(0,r.jsxs)(t.p,{children:[`Tailwind CSS v4 utilities mapped to the ODS tokens. `,(0,r.jsx)(i,{to:`/guides/tailwind`,children:`See Documentation`}),`.`]}),`
`,(0,r.jsx)(a,{label:`New components`,level:3}),`
`,(0,r.jsx)(t.p,{children:(0,r.jsx)(t.strong,{children:`Command`})}),`
`,(0,r.jsxs)(t.p,{children:[(0,r.jsx)(i,{to:`/components/command`,children:`See Documentation`}),`.`]}),`
`,(0,r.jsx)(a,{label:`Feature updates`,level:3}),`
`,(0,r.jsx)(t.p,{children:(0,r.jsx)(t.strong,{children:`Accordion`})}),`
`,(0,r.jsxs)(t.ul,{children:[`
`,(0,r.jsxs)(t.li,{children:[`New attribute `,(0,r.jsx)(t.code,{children:`emphasis`}),` has been added.`]}),`
`]}),`
`,(0,r.jsx)(t.p,{children:(0,r.jsx)(t.strong,{children:`Badge`})}),`
`,(0,r.jsxs)(t.ul,{children:[`
`,(0,r.jsxs)(t.li,{children:[`New attributes `,(0,r.jsx)(t.code,{children:`status`}),` and `,(0,r.jsx)(t.code,{children:`emphasis`}),` have been added.`]}),`
`]}),`
`,(0,r.jsx)(t.p,{children:(0,r.jsx)(t.strong,{children:`Button`})}),`
`,(0,r.jsxs)(t.ul,{children:[`
`,(0,r.jsxs)(t.li,{children:[`New attributes `,(0,r.jsx)(t.code,{children:`status`}),` and `,(0,r.jsx)(t.code,{children:`emphasis`}),` have been added, `,(0,r.jsx)(t.code,{children:`emphasis`}),` replaces `,(0,r.jsx)(t.code,{children:`variant`}),`.`]}),`
`]}),`
`,(0,r.jsx)(t.p,{children:(0,r.jsx)(t.strong,{children:`Card`})}),`
`,(0,r.jsxs)(t.ul,{children:[`
`,(0,r.jsxs)(t.li,{children:[`New attribute `,(0,r.jsx)(t.code,{children:`status`}),` has been added.`]}),`
`]}),`
`,(0,r.jsx)(t.p,{children:(0,r.jsx)(t.strong,{children:`Drawer`})}),`
`,(0,r.jsxs)(t.ul,{children:[`
`,(0,r.jsxs)(t.li,{children:[`New attribute `,(0,r.jsx)(t.code,{children:`backdrop`}),` has been added. With it, the page no longer scrolls and a click on the backdrop closes the drawer.`]}),`
`]}),`
`,(0,r.jsx)(t.p,{children:(0,r.jsx)(t.strong,{children:`Input`})}),`
`,(0,r.jsxs)(t.ul,{children:[`
`,(0,r.jsxs)(t.li,{children:[`New attributes `,(0,r.jsx)(t.code,{children:`startContent`}),` and `,(0,r.jsx)(t.code,{children:`endContent`}),` have been added.`]}),`
`]}),`
`,(0,r.jsx)(t.p,{children:(0,r.jsx)(t.strong,{children:`Message`})}),`
`,(0,r.jsxs)(t.ul,{children:[`
`,(0,r.jsxs)(t.li,{children:[`New attributes `,(0,r.jsx)(t.code,{children:`status`}),` and `,(0,r.jsx)(t.code,{children:`emphasis`}),` have been added, `,(0,r.jsx)(t.code,{children:`emphasis`}),` replaces `,(0,r.jsx)(t.code,{children:`variant`}),`.`]}),`
`]}),`
`,(0,r.jsx)(t.p,{children:(0,r.jsx)(t.strong,{children:`Pagination`})}),`
`,(0,r.jsxs)(t.ul,{children:[`
`,(0,r.jsxs)(t.li,{children:[`New attributes `,(0,r.jsx)(t.code,{children:`getPageUrl`}),` and `,(0,r.jsx)(t.code,{children:`linkAs`}),` have been added, to render the pages as links.`]}),`
`]}),`
`,(0,r.jsx)(t.p,{children:(0,r.jsx)(t.strong,{children:`Spinner`})}),`
`,(0,r.jsxs)(t.ul,{children:[`
`,(0,r.jsxs)(t.li,{children:[`New CSS custom property `,(0,r.jsx)(t.code,{children:`--ods-spinner-color`}),` has been added.`]}),`
`]}),`
`,(0,r.jsx)(t.p,{children:(0,r.jsx)(t.strong,{children:`Table`})}),`
`,(0,r.jsxs)(t.ul,{children:[`
`,(0,r.jsxs)(t.li,{children:[`New attribute `,(0,r.jsx)(t.code,{children:`striped`}),` has been added, it replaces `,(0,r.jsx)(t.code,{children:`variant`}),`.`]}),`
`]}),`
`,(0,r.jsx)(t.p,{children:(0,r.jsx)(t.strong,{children:`Tabs`})}),`
`,(0,r.jsxs)(t.ul,{children:[`
`,(0,r.jsxs)(t.li,{children:[`New attribute `,(0,r.jsx)(t.code,{children:`mountStrategy`}),` has been added, to choose when the content of the inactive panels is rendered.`]}),`
`]}),`
`,(0,r.jsx)(t.p,{children:(0,r.jsx)(t.strong,{children:`Tag`})}),`
`,(0,r.jsxs)(t.ul,{children:[`
`,(0,r.jsxs)(t.li,{children:[`New attribute `,(0,r.jsx)(t.code,{children:`status`}),` has been added.`]}),`
`]}),`
`,(0,r.jsx)(t.p,{children:(0,r.jsx)(t.strong,{children:`Toaster`})}),`
`,(0,r.jsxs)(t.ul,{children:[`
`,(0,r.jsxs)(t.li,{children:[`New method `,(0,r.jsx)(t.code,{children:`toast.accent()`}),` has been added, it replaces `,(0,r.jsx)(t.code,{children:`toast.primary()`}),`.`]}),`
`]}),`
`,(0,r.jsx)(a,{label:`Bug fixes`,level:3}),`
`,(0,r.jsx)(t.p,{children:(0,r.jsx)(t.strong,{children:`Select`})}),`
`,(0,r.jsxs)(t.ul,{children:[`
`,(0,r.jsx)(t.li,{children:`The hidden native select no longer makes the page taller and scrollable.`}),`
`]}),`
`,(0,r.jsx)(t.p,{children:(0,r.jsx)(t.strong,{children:`Themes`})}),`
`,(0,r.jsxs)(t.ul,{children:[`
`,(0,r.jsxs)(t.li,{children:[`TypeScript 6 accepts the stylesheet imports, such as `,(0,r.jsx)(t.code,{children:`import '@ovhcloud/ods-themes/default/css'`}),` and `,(0,r.jsx)(t.code,{children:`import '@ovhcloud/ods-react/normalize-css'`}),`.`]}),`
`]}),`
`,(0,r.jsx)(t.p,{children:(0,r.jsx)(t.strong,{children:`Recipes`})}),`
`,(0,r.jsxs)(t.ul,{children:[`
`,(0,r.jsx)(t.li,{children:`The fields and icon buttons of Chat, Dashboard Card, Data Grid, Data Grid With Query Filter, Range Input and Feature List Product Card have an accessible name.`}),`
`]})]})}function a(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(i,{...e})}):i(e)}function o(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{a as default};