// The highlighter is created as usual and renders the code as plain text.
async function createHighlighterCore(): Promise<{ dispose: () => void }> {
  return { dispose: (): void => {} };
}

function createOnigurumaEngine(): object {
  return {};
}

function useShikiHighlighter(code: string): string {
  return code;
}

export {
  createHighlighterCore,
  createOnigurumaEngine,
  useShikiHighlighter,
};
