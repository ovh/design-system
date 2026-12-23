import{i as e}from"./rolldown-runtime-COiEfhsA.js";import{t}from"./jsx-runtime-DePvh3-m.js";import{y as n}from"./index-DR-n7r3P.js";var r=e(t());function i(e){let t={code:`code`,em:`em`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...n(),...e.components},{BestPractices:i,Canvas:a,DocLink:s,ExternalLink:c,Heading:l,Icon:u,IdentityCard:d}=t;return i||o(`BestPractices`,!0),a||o(`Canvas`,!0),s||o(`DocLink`,!0),c||o(`ExternalLink`,!0),l||o(`Heading`,!0),u||o(`Icon`,!0),d||o(`IdentityCard`,!0),(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)(t.p,{children:(0,r.jsxs)(t.em,{children:[(0,r.jsx)(t.strong,{children:`Visually Hidden`}),` hides content from the screen while keeping it available to screen readers.`]})}),`
`,(0,r.jsx)(a,{story:`Overview`,source:`none`}),`
`,(0,r.jsx)(l,{label:`Overview`,level:2}),`
`,(0,r.jsx)(d,{aliases:[`Screen Reader Only`,`SR Only`],githubUrl:`https://github.com/ovh/design-system/tree/master/packages/ods-react/src/components/visually-hidden`,name:`Visually Hidden`,startingVersion:20,children:(0,r.jsxs)(t.p,{children:[(0,r.jsx)(t.strong,{children:`Visually Hidden`}),` renders its content in the accessibility tree but not on the screen. It adds text that only assistive technologies need, and hosts live regions that announce changes.`]})}),`
`,(0,r.jsx)(l,{label:`Usage`,level:2}),`
`,(0,r.jsxs)(t.p,{children:[(0,r.jsx)(t.strong,{children:`Visually Hidden`}),` is used when the screen already conveys a piece of information visually, through an icon, a position or a color, and screen readers need it as text:`]}),`
`,(0,r.jsxs)(t.ul,{children:[`
`,(0,r.jsxs)(t.li,{children:[`Give a meaningful icon its text, like a status icon next to a value. An icon-only button is named with an `,(0,r.jsx)(t.code,{children:`aria-label`}),` instead, see `,(0,r.jsx)(s,{to:`/components/button`,children:`Button`}),`.`]}),`
`,(0,r.jsx)(t.li,{children:`Complete a link or button text whose meaning depends on its surroundings, like "Read more".`}),`
`,(0,r.jsxs)(t.li,{children:[`Announce a change without moving the focus, with `,(0,r.jsx)(t.code,{children:`role="status"`}),`.`]}),`
`]}),`
`,(0,r.jsx)(l,{label:`Dos & Don'ts`,level:3}),`
`,(0,r.jsx)(i,{donts:[`- Don't hide content that sighted users also need: if it is useful to read, show it`,`- Don't put focusable elements inside Visually Hidden: keyboard users would reach an element they cannot see`,`- Don't repeat text that is already visible: screen readers would read it twice`,`- Don't create and fill a status region in the same render: screen readers only announce changes to a region already in the page`],dos:[`- Write the hidden text as part of the visible text it completes, so both read as one sentence`,`- Render the status region empty on load, then update its text when something happens`,`- Keep announcements short: one sentence that states the result`]}),`
`,(0,r.jsx)(l,{label:`Behavior`,level:2}),`
`,(0,r.jsxs)(t.p,{children:[(0,r.jsx)(t.strong,{children:`Visually Hidden`}),` renders a `,(0,r.jsx)(t.code,{children:`span`}),` that takes one pixel, clipped, and is positioned out of the flow, so its content takes no room in the layout. Being absolutely positioned, it escapes a scrolling container that is not positioned itself, and can make the page scroll: give that container `,(0,r.jsx)(t.code,{children:`position: relative`}),`.`]}),`
`,(0,r.jsx)(l,{label:`Variation`,level:2}),`
`,(0,r.jsx)(l,{label:`Completing a visible text`,level:3}),`
`,(0,r.jsx)(a,{story:`LinkContext`}),`
`,(0,r.jsx)(t.p,{children:`Screen readers read "Read more about the billing of your VPS", sighted users see "Read more".`}),`
`,(0,r.jsx)(l,{label:`Navigation`,level:2}),`
`,(0,r.jsxs)(t.p,{children:[(0,r.jsx)(t.strong,{children:`Visually Hidden`}),` is not focusable and must not contain focusable elements.`]}),`
`,(0,r.jsx)(l,{label:`Accessibility`,level:2}),`
`,(0,r.jsx)(l,{label:`Announcing a change`,level:3}),`
`,(0,r.jsxs)(t.p,{children:[`Give `,(0,r.jsx)(t.strong,{children:`Visually Hidden`}),` the `,(0,r.jsx)(c,{href:`https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Roles/status_role`,children:`status role`}),` to announce the result of an action without moving the focus. The region must be in the page before its text changes.`]}),`
`,(0,r.jsx)(a,{story:`AccessibilityStatus`}),`
`,(0,r.jsxs)(t.p,{children:[(0,r.jsx)(u,{name:`circle-check`,style:{color:`var(--ods-semantic-color-content-success)`}}),` Screen readers will announce "Settings saved." after the click, while the focus stays on the button.`]}),`
`,(0,r.jsxs)(t.p,{children:[`The `,(0,r.jsx)(t.strong,{children:`Clipboard`}),` and `,(0,r.jsx)(t.strong,{children:`Code`}),` components rely on the same pattern to announce a copy. `,(0,r.jsx)(t.strong,{children:`CartTotal`}),` announces a new total without it: its visible label and price form the status region.`]})]})}function a(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(i,{...e})}):i(e)}function o(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{a as default};