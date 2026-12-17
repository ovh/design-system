import assert from 'node:assert/strict';
import { mkdirSync, mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { describe, it } from 'node:test';

import { checkFiles, checkStylesheet } from '../check-tokens.mjs';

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

  it('accepts a locally declared custom property that holds a font family token, as a font family', () => {
    expectRules('.a { --a-font: var(--ods-semantic-font-family-body); font-family: var(--a-font); }', []);
  });

  it('reports, at its declaration, a local custom property that a font family reads and that holds a font name', () => {
    const [violation] = expectRules('.a { --a-font: Georgia, serif; font-family: var(--a-font); }', ['raw-value']);
    assert.equal(violation.value, 'Georgia, serif');
  });

  it('reports a font name that a font family reads through two local custom properties', () => {
    expectRules('.a { --a-font: Georgia; --b-font: var(--a-font); font-family: var(--b-font); }', ['raw-value']);
  });

  it('reports the three declarations of the review, with the padding', () => {
    const source = [
      '.a {',
      '  background: var(--ods-semantic-color-surface-brand) 12px 8px / 16px no-repeat;',
      '  text-decoration: underline 3px;',
      '  font-family: Georgia, serif;',
      '  padding: 12px;',
      '}',
    ].join('\n');
    assert.deepEqual(
      checkStylesheet(source, FILE).map(({ line, rule, value }) => ({ line, rule, value })),
      [
        { line: 2, rule: 'raw-value', value: '12px' },
        { line: 3, rule: 'raw-value', value: '3px' },
        { line: 4, rule: 'raw-value', value: 'Georgia, serif' },
        { line: 5, rule: 'raw-value', value: '12px' },
      ],
    );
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

  it('reports a palette token, which names a raw colour of the theme', () => {
    expectRules('.a { color: var(--ods-palette-blue-500); padding: var(--ods-semantic-size-space-inset-block); }', ['palette-token']);
  });

  it('reports a link variable of the ODS link as a token only when it is not one of its variables', () => {
    expectRules('.a { text-decoration-thickness: var(--ods-link-underline-thickness, var(--ods-semantic-border-thickness)); }', [], {
      knownTokens: new Set(['--ods-semantic-border-thickness']),
    });
    expectRules('.a { text-decoration-thickness: var(--ods-link-underline-width); }', ['unknown-token'], {
      knownTokens: new Set(['--ods-semantic-border-thickness']),
    });
  });

  it('accepts the source measures of the layout module and reports any other raw value there', () => {
    expectRules('$website-aside-width: 400px;', [], { file: 'src/styles/_layout.scss' });
    expectRules('$gutter: 16px;', ['raw-value'], { file: 'src/styles/_layout.scss' });
  });
});

const TOKEN_KNOWN = new Set(['--ods-semantic-size-space-gap-group', '--ods-semantic-size-space-inset-block']);
const LAYOUT = "@use '../../styles/layout'; ";

// One row per case: [name, stylesheet, expected rules, options].
const CASES = [
  // Logical and long-hand sides and corners.
  ['border-block-end with a raw width', '.a { border-block-end: 1px solid var(--ods-semantic-color-border-container); }', ['raw-value']],
  ['border-inline-start-width', '.a { border-inline-start-width: 2px; }', ['raw-value']],
  ['border-top-left-radius', '.a { border-top-left-radius: 4px; }', ['raw-value']],
  ['border-start-start-radius', '.a { border-start-start-radius: 4px; }', ['raw-value']],
  ['padding-inline', '.a { padding-inline: 8px; }', ['raw-value']],
  ['margin-block-start', '.a { margin-block-start: 8px; }', ['raw-value']],
  ['inset-inline', '.a { inset-inline: 8px; }', ['raw-value']],

  // Colour functions and system colours.
  ['oklch()', '.a { color: oklch(0.7 0.1 200); }', ['color-literal']],
  ['oklab()', '.a { color: oklab(0.7 0.1 0.05); }', ['color-literal']],
  ['lab()', '.a { color: lab(50% 40 59); }', ['color-literal']],
  ['lch()', '.a { color: lch(50% 40 280); }', ['color-literal']],
  ['hwb()', '.a { color: hwb(200 10% 20%); }', ['color-literal']],
  ['color-mix() with a literal inside', '.a { background: color-mix(in srgb, red 50%, transparent); }', ['color-literal']],
  ['the system colour LinkText', '.a { color: LinkText; }', ['color-literal']],
  ['the system colour Canvas', '.a { background: Canvas; }', ['color-literal']],
  ['the system colour CanvasText', '.a { color: CanvasText; }', ['color-literal']],
  ['the system colour ButtonText', '.a { color: ButtonText; }', ['color-literal']],

  // Properties missing from the raw-value list.
  ['inline-size', '.a { inline-size: 320px; }', ['raw-value']],
  ['block-size', '.a { block-size: 320px; }', ['raw-value']],
  ['min-inline-size', '.a { min-inline-size: 320px; }', ['raw-value']],
  ['max-block-size', '.a { max-block-size: 320px; }', ['raw-value']],
  ['the basis of the flex shorthand', '.a { flex: 1 1 200px; }', ['raw-value']],
  ['grid-auto-rows', '.a { grid-auto-rows: 120px; }', ['raw-value']],
  ['grid-auto-columns', '.a { grid-auto-columns: 120px; }', ['raw-value']],
  ['text-shadow', '.a { text-shadow: 0 2px 4px var(--ods-semantic-color-border-container); }', ['raw-value']],
  ['filter: drop-shadow()', '.a { filter: drop-shadow(0 2px 4px var(--ods-semantic-color-border-container)); }', ['raw-value']],
  ['the animation shorthand', '.a { animation: spin 1s linear; }', ['raw-value']],
  ['animation-delay', '.a { animation-delay: 200ms; }', ['raw-value']],
  ['transition-delay', '.a { transition-delay: 200ms; }', ['raw-value']],
  ['border-spacing', '.a { border-spacing: 4px; }', ['raw-value']],
  ['text-decoration-thickness', '.a { text-decoration-thickness: 2px; }', ['raw-value']],
  ['text-underline-offset', '.a { text-underline-offset: 2px; }', ['raw-value']],
  ['outline-offset', '.a { outline-offset: 2px; }', ['raw-value']],
  ['letter-spacing', '.a { letter-spacing: 0.02em; }', ['raw-value']],
  ['word-spacing', '.a { word-spacing: 2px; }', ['raw-value']],
  ['text-indent', '.a { text-indent: 2rem; }', ['raw-value']],
  ['scroll-margin-top', '.a { scroll-margin-top: 80px; }', ['raw-value']],
  ['scroll-padding-inline', '.a { scroll-padding-inline: 16px; }', ['raw-value']],
  ['a vendor-prefixed border-radius', '.a { -webkit-border-radius: 4px; }', ['raw-value']],
  ['a vendor-prefixed animation-delay', '.a { -webkit-animation-delay: 200ms; }', ['raw-value']],

  // Transforms, backgrounds and media queries: their lengths are raw values, their angles are not.
  ['a raw length in transform', '.a { transform: translate(8px, 0); }', ['raw-value']],
  ['a rotation is not a size', '.a { transform: rotate(180deg); }', []],
  ['a scale factor is not a size', '.a { transform: scale(1.1); }', []],
  ['background-size with a raw length', '.a { background-size: 16px 16px; }', ['raw-value']],
  ['the background shorthand with a raw position and size', '.a { background: var(--ods-semantic-color-surface-brand) 12px 8px / 16px no-repeat; }', ['raw-value']],
  ['the background shorthand with a token alone is allowed', '.a { background: var(--ods-semantic-color-surface-brand); }', []],

  // The text-decoration shorthand and the font family.
  ['the text-decoration shorthand with a raw thickness', '.a { text-decoration: underline 3px; }', ['raw-value']],
  ['the text-decoration shorthand with a keyword is allowed', '.a { text-decoration: underline; }', []],
  ['a font family named by keywords', '.a { font-family: Georgia, serif; }', ['raw-value']],
  ['a font family named by a string', '.a { font-family: "Source Sans Pro"; }', ['raw-value']],
  ['a font family token with a fallback font', '.a { font-family: var(--ods-semantic-font-family-body, sans-serif); }', ['raw-value']],
  ['a font family token with a token as fallback', '.a { font-family: var(--ods-semantic-font-family-body, var(--ods-semantic-font-family-heading)); }', ['raw-value']],
  ['a list of font family tokens', '.a { font-family: var(--ods-semantic-font-family-body), var(--ods-semantic-font-family-heading); }', ['raw-value']],
  ['a font family token is allowed', '.a { font-family: var(--ods-semantic-font-family-body); }', []],
  ['font-family: inherit is allowed', '.a { font-family: inherit; }', []],
  ['a local Sass variable in @media', '@media (min-width: $breakpoint) { .a { color: var(--ods-semantic-color-content-text); } }', ['raw-value']],

  // Colour roles: a colour token must belong to the family its property paints.
  ['a surface token as a text colour', '.a { color: var(--ods-semantic-color-surface-brand); }', ['color-role']],
  ['a content token as a background', '.a { background-color: var(--ods-semantic-color-content-text); }', ['color-role']],
  ['a status surface as a background is allowed', '.a { background-color: var(--ods-semantic-color-surface-information-subtle); }', []],
  ['a content token as a border colour', '.a { border-block-end: var(--ods-semantic-border-thickness) solid var(--ods-semantic-color-content-on-brand-solid); }', ['color-role']],
  ['a border token as a border colour is allowed', '.a { border-block-end: var(--ods-semantic-border-thickness) solid var(--ods-semantic-color-border-container); }', []],
  ['a content token as an outline colour is allowed', '.a { outline-color: var(--ods-semantic-color-content-on-brand-solid); }', []],

  // Keywords and percentages that stand for raw values.
  ['font-weight: bold', '.a { font-weight: bold; }', ['raw-value']],
  ['font-weight: 600', '.a { font-weight: 600; }', ['raw-value']],
  ['border-width: thin', '.a { border-width: thin; }', ['raw-value']],
  ['border-width: medium', '.a { border-top-width: medium; }', ['raw-value']],
  ['border-width: thick', '.a { border-width: thick; }', ['raw-value']],
  ['opacity: 50%', '.a { opacity: 50%; }', ['raw-value']],
  ['font-weight: inherit is allowed', '.a { font-weight: inherit; }', []],
  ['a v20 token for a border width is allowed', '.a { border-width: var(--ods-semantic-border-thickness); }', []],

  // @container parameters and #{…} interpolation.
  ['a raw length in @container', '@container (min-width: 480px) { .a { color: inherit; } }', ['raw-value']],
  ['a raw length in an interpolation', '.a { padding: #{12px} 0; }', ['raw-value']],

  // Local declarations of --ods-* custom properties.
  ['a raw value on a local --ods-* custom property', '.a { --ods-button-border-radius: 12px; }', ['raw-value']],
  ['a redefinition of a v20 token', '.a { --ods-semantic-size-space-gap-group: 20px; }', ['token-redefinition'], { knownTokens: TOKEN_KNOWN }],
  ['a redefinition of a v20 token to another token', '.a { --ods-semantic-size-space-gap-group: var(--ods-semantic-size-space-inset-block); }', ['token-redefinition'], { knownTokens: TOKEN_KNOWN }],
  ['a component property set to a v20 token stays allowed', '.a { --ods-button-background-color-brand-medium: var(--ods-semantic-size-space-inset-block); }', [], { knownTokens: TOKEN_KNOWN }],
  ['a component property set to transparent stays allowed', '.a { --ods-button-background-color-brand-medium: transparent; }', []],

  // Typography: a layout variable must name the property it sets.
  ['font-size taken from a layout width', `${LAYOUT}.a { font-size: layout.$website-content-max-width; }`, ['typography']],
  ['line-height taken from a font size', `${LAYOUT}.a { line-height: layout.$website-display-font-size; }`, ['typography']],
  ['line-height taken from the layout line height is allowed', `${LAYOUT}.a { line-height: layout.$website-display-line-height; }`, []],
];

describe('checkStylesheet, cases of the token rule', () => {
  for (const [name, source, expected, options] of CASES) {
    it(name, () => {
      const violations = checkStylesheet(source, FILE, options?.knownTokens);
      assert.deepEqual(violations.map((violation) => violation.rule), expected);
    });
  }
});

describe('checkFiles, the theme build', () => {
  const stylesheet = '.a { color: var(--ods-semantic-color-content-unknown); }';
  const makeRoot = (withTheme) => {
    const root = mkdtempSync(join(tmpdir(), 'check-tokens-'));
    mkdirSync(join(root, 'src'));
    writeFileSync(join(root, 'src', 'a.scss'), stylesheet);
    const theme = join(root, 'theme');
    if (withTheme) {
      mkdirSync(theme);
      writeFileSync(join(theme, 'light.tokens.json'), JSON.stringify({ root: { '--ods-semantic-color-known': 'red' } }));
      writeFileSync(join(theme, 'light.css'), ':root { --ods-semantic-color-known: red; }');
    }
    return { glob: join(root, 'src', '*.scss'), theme };
  };

  it('warns once and skips unknown-token when the theme build is missing', async () => {
    const { glob, theme } = makeRoot(false);
    const warnings = [];
    const { violations } = await checkFiles([glob], { themeDirectory: theme, warn: (line) => warnings.push(line) });
    assert.deepEqual(violations.map((violation) => violation.rule), []);
    assert.equal(warnings.length, 1);
    assert.match(warnings[0], /skipped/);
  });

  it('fails when the theme build is missing and tokens are required', async () => {
    const { glob, theme } = makeRoot(false);
    await assert.rejects(checkFiles([glob], { requireTokens: true, themeDirectory: theme }), /Theme build not found/);
  });

  it('reports unknown-token when the theme build is present', async () => {
    const { glob, theme } = makeRoot(true);
    const { violations } = await checkFiles([glob], { requireTokens: true, themeDirectory: theme, warn: () => {} });
    assert.deepEqual(violations.map((violation) => violation.rule), ['unknown-token']);
  });
});
