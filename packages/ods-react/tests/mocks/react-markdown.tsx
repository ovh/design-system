import { type JSX, type ReactNode } from 'react';

// The Markdown source renders as plain text.
function ReactMarkdown({ children }: { children?: ReactNode }): JSX.Element {
  return <>{ children }</>;
}

export default ReactMarkdown;
