import { Link } from '../../../link/src';
import { Markdown } from '../../src';

export default {
  component: Markdown,
  title: 'Tests accessibility',
};

export const CustomComponent = () => (
  <Markdown
    component={{
      a: ({ children, href }) => <Link href={ href } target="_blank">{ children }</Link>,
    }}
    content="Here is an example with a [target blank link](https://ovh.github.io/design-system/)" />
);

export const Default = () => (
  <Markdown content={ `# Heading 1
## Heading 2
### Heading 3
#### Heading 4
##### Heading 5
###### Heading 6
> Blockquotes

Wanna know more about **OVHCloud Design System**? Check the [Documentation](https://ovh.github.io/design-system/).

- First item
- Second item

---

\`Inline code\`
\`\`\`
// print something in the console
console.log('Hello World!');
\`\`\`

| Column 1 | Column 2 |
| --- | --- |
| Value 1 | Value 2 |
` } />
);
