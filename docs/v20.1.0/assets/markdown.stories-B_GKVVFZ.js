import{i as e,n as t}from"./rolldown-runtime-COiEfhsA.js";import{r as n,t as r}from"./nord-B1mEcbJS.js";import{t as i}from"./react-C_39A_FD.js";import{B as a,F as o,G as s,H as c,I as l,S as u,tt as d}from"./index-DR-n7r3P.js";import{t as f}from"./src-Br7Ks3TH.js";import{n as p,t as m}from"./src-BzWmh5vb.js";import{t as h}from"./controls-Cw1EIeDH.js";import{t as g}from"./source-Cx2NEQZ_.js";import{t as _}from"./jsx-runtime-DePvh3-m.js";var v=t({AnatomyTech:()=>x,CodeHighlighter:()=>w,CustomComponent:()=>C,Default:()=>S,Overview:()=>T,ThemeGenerator:()=>E,default:()=>b});i();var y=e(_(),1),b={argTypes:h([`component`]),component:f,title:`React Components/Markdown`},x={tags:[`!dev`],render:({})=>(0,y.jsx)(`div`,{"data-ods":`markdown-story`,children:(0,y.jsx)(f,{content:`# Readme
  Wanna know more about **OVHCloud Design System**?

  Check the [Documentation](https://ovh.github.io/design-system/).`})})},S={globals:{imports:`import { Markdown } from '@ovhcloud/ods-react';`},tags:[`!dev`],render:({})=>(0,y.jsx)(f,{content:`# Heading 1
  ## Heading 2
  ### Heading 3
  #### Heading 4
  ##### Heading 5
  ###### Heading 6
  > Blockquotes

  \`Inline code\`
  \`\`\`
  // print something in the console
  console.log('Hello World!');
  \`\`\`

  | Column 1 | Column 2 |
  | --- | --- |
  | Value 1 | Value 2 |
  `})},C={globals:{imports:`import { Link, Markdown } from '@ovhcloud/ods-react';`},parameters:{docs:{source:{...g()}}},tags:[`!dev`],render:({})=>(0,y.jsx)(f,{component:{a:({children:e,href:t})=>(0,y.jsx)(u,{href:t,target:`_blank`,children:e})},content:`Here is an example with a [target blank link](https://ovh.github.io/design-system/)`})},w={globals:{imports:`import { Code, Markdown } from '@ovhcloud/ods-react';
import lang from '@shikijs/langs/typescript';
import theme from '@shikijs/themes/nord';`},tags:[`!dev`],render:({})=>(0,y.jsx)(f,{component:{code:({children:e})=>(0,y.jsx)(d,{highlighter:{language:n,theme:r},children:e})},content:"# Highlighted Code\n  ```\n  // print something in the console\n  console.log('Hello World!');\n  ```\n  "})},T={tags:[`!dev`],parameters:{layout:`centered`},render:({})=>{let e=`# Readme
Wanna know more about **OVHCloud Design System**?

Check the [Documentation](https://ovh.github.io/design-system/).`;return(0,y.jsxs)(o,{defaultValue:`preview`,style:{height:`240px`,width:`350px`},variant:l.switch,children:[(0,y.jsxs)(a,{children:[(0,y.jsx)(s,{value:`preview`,children:`Preview`}),(0,y.jsx)(s,{value:`source`,children:`Source`})]}),(0,y.jsx)(c,{value:`preview`,children:(0,y.jsx)(f,{content:e})}),(0,y.jsx)(c,{value:`source`,children:(0,y.jsx)(m,{preset:p.paragraph,style:{whiteSpace:`break-spaces`},children:e})})]})}},E={parameters:{layout:`fullscreen`},tags:[`!dev`],render:({})=>(0,y.jsx)(f,{content:`# Heading 1
  ## Heading 2
  ### Heading 3
  #### Heading 4
  ##### Heading 5
  ###### Heading 6
  > Blockquotes

  \`Inline code\`
  \`\`\`
  // print something in the console
  console.log('Hello World!');
  \`\`\`

  | Column 1 | Column 2 |
  | --- | --- |
  | Value 1 | Value 2 |
  `})};export{v as t};