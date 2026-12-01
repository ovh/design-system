import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { checkStylesheet } from '../check-tokens.mjs';

const FILE = 'sample.scss';

function expectRules(source, expected, { file = FILE, knownTokens } = {}) {
  const violations = checkStylesheet(source, file, knownTokens);
  assert.deepEqual(
    violations.map((violation) => violation.rule),
    expected,
  );
  if (expected.length > 0) {
    assert.equal(violations[0].file, file);
    assert.equal(violations[0].line, 1);
  }
  return violations;
}

describe('checkStylesheet', () => {
  it('reports a hex colour literal', () => {
    expectRules('.a { color: #fff; }', ['color-literal']);
  });

  it('reports every colour literal of a value', () => {
    expectRules('.a { background: linear-gradient(red, rgb(0 0 0)); }', ['color-literal', 'color-literal']);
  });

  it('reports a legacy v19 token', () => {
    // Built by concatenation: the retired-token lint would otherwise flag this file.
    const legacy = ['--ods', 'color', 'primary', '500'].join('-');
    expectRules(`.a { color: var(${legacy}); }`, ['legacy-token']);
  });

  it('reports a custom property that is neither an ODS token nor declared in the file', () => {
    expectRules('.a { color: var(--kimsufi-yellow); }', ['foreign-property']);
  });

  it('accepts a locally declared custom property that holds a v20 token', () => {
    expectRules('.a { --a-gap: var(--ods-semantic-size-space-gap-block); gap: var(--a-gap); }', []);
  });

  it('reports a font size written in a stylesheet', () => {
    expectRules('.a { font-size: 1rem; }', ['typography']);
  });

  it('accepts a font size taken from the layout module', () => {
    expectRules("@use '../../styles/layout'; .a { font-size: layout.$website-display-font-size; }", []);
  });

  it('reports the declaration of a local custom property that holds a raw length', () => {
    expectRules('.a { --pad: 24px; padding: var(--pad); }', ['raw-value']);
  });

  it('reports a v20-looking token that the theme does not define', () => {
    expectRules('.a { color: var(--ods-semantic-color-content-txt); }', ['unknown-token'], {
      knownTokens: new Set(['--ods-semantic-color-content-text']),
    });
  });

  it('reports a raw spacing shorthand once per declaration', () => {
    expectRules('.a { padding: 24px 0 48px; }', ['raw-value']);
  });

  it('accepts a v20 token multiplied inside calc', () => {
    expectRules('.a { padding: calc(var(--ods-semantic-size-space-inset-block) * 2) 0; }', []);
  });

  it('reports a raw length inside calc when no token is present', () => {
    expectRules('.a { padding: calc(8px * 2); }', ['raw-value']);
  });

  it('reports a local Sass variable at its declaration only', () => {
    expectRules('$gap: 12px; .a { gap: $gap; }', ['raw-value']);
  });

  it('accepts a max-width taken from the layout module', () => {
    expectRules("@use '../../styles/layout'; .a { max-width: layout.$website-content-max-width; }", []);
  });

  it('reports a raw max-width', () => {
    expectRules('.a { max-width: 760px; }', ['raw-value']);
  });

  it('reports a raw length in a media query', () => {
    expectRules('@media (min-width: 768px) { .a { color: inherit; } }', ['raw-value']);
  });

  it('accepts percentages, auto and zero opacity', () => {
    expectRules('.a { width: 100%; margin: 0 auto; opacity: 0; }', []);
  });

  it('ignores Sass line comments', () => {
    expectRules('// color: #fff', []);
  });

  it('accepts the layout file declaring its own variables', () => {
    expectRules('$website-content-max-width: 1280px;', [], { file: 'src/styles/_layout.scss' });
  });

  it('accepts an integer repeat count in a grid template', () => {
    expectRules('.a { grid-template-columns: repeat(3, 1fr); }', []);
  });

  it('reports a raw track size inside a grid template repeat', () => {
    expectRules('.a { grid-template-columns: repeat(3, 200px); }', ['raw-value']);
  });

  it('reports a raw value on the line where it sits in a multi-line value', () => {
    const source = '\n\n\n\n\n.a {\n  box-shadow:\n    0 0 4px var(--ods-x),\n    0 0 #fff;\n}';
    const violations = checkStylesheet(source, FILE);
    assert.deepEqual(
      violations.map(({ rule, line, value }) => ({ rule, line, value })),
      [
        { rule: 'raw-value', line: 8, value: '4px' },
        { rule: 'color-literal', line: 9, value: '#fff' },
      ],
    );
  });

  it('reports the first raw value of a multi-line value on its own line', () => {
    const source = '\n\n\n\n\n.a {\n  box-shadow:\n    0 0 4px rgba(0, 0, 0, .2),\n    0 0 4px #fff;\n}';
    const violations = checkStylesheet(source, FILE);
    assert.deepEqual(
      violations.map(({ rule, line }) => ({ rule, line })),
      [
        { rule: 'color-literal', line: 8 },
        { rule: 'raw-value', line: 8 },
        { rule: 'color-literal', line: 9 },
      ],
    );
  });

  it('does not read a palette token name as a colour or a number', () => {
    expectRules('.a { color: var(--ods-palette-blue-500); padding: var(--ods-semantic-size-space-inset-block); }', []);
  });
});
