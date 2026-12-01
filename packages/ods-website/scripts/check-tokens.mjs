/**
 * Fails when a stylesheet of the package uses anything other than ODS v20 design tokens:
 * colour literals, v19 tokens, foreign custom properties, raw lengths, typography written in
 * the stylesheet, or unknown tokens.
 *
 * Usage: node scripts/check-tokens.mjs 'src/**\/*.scss'   (from packages/ods-website)
 */
import { existsSync, readFileSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { glob } from 'glob';
import postcss from 'postcss';
import postcssScss from 'postcss-scss';

const THEME_DIRECTORY = join(dirname(fileURLToPath(import.meta.url)), '../../themes/dist/white-label');
const NAMED_COLORS = new Set(
  `aliceblue antiquewhite aqua aquamarine azure beige bisque black blanchedalmond blue blueviolet brown
  burlywood cadetblue chartreuse chocolate coral cornflowerblue cornsilk crimson cyan darkblue darkcyan
  darkgoldenrod darkgray darkgreen darkgrey darkkhaki darkmagenta darkolivegreen darkorange darkorchid
  darkred darksalmon darkseagreen darkslateblue darkslategray darkslategrey darkturquoise darkviolet
  deeppink deepskyblue dimgray dimgrey dodgerblue firebrick floralwhite forestgreen fuchsia gainsboro
  ghostwhite gold goldenrod gray green greenyellow grey honeydew hotpink indianred indigo ivory khaki
  lavender lavenderblush lawngreen lemonchiffon lightblue lightcoral lightcyan lightgoldenrodyellow
  lightgray lightgreen lightgrey lightpink lightsalmon lightseagreen lightskyblue lightslategray
  lightslategrey lightsteelblue lightyellow lime limegreen linen magenta maroon mediumaquamarine
  mediumblue mediumorchid mediumpurple mediumseagreen mediumslateblue mediumspringgreen
  mediumturquoise mediumvioletred midnightblue mintcream mistyrose moccasin navajowhite navy oldlace
  olive olivedrab orange orangered orchid palegoldenrod palegreen paleturquoise palevioletred
  papayawhip peachpuff peru pink plum powderblue purple rebeccapurple red rosybrown royalblue
  saddlebrown salmon sandybrown seagreen seashell sienna silver skyblue slateblue slategray slategrey
  snow springgreen steelblue tan teal thistle tomato turquoise violet wheat white whitesmoke yellow
  yellowgreen`.split(/\s+/),
);
const NON_COLOR_KEYWORDS = new Set(['transparent', 'currentcolor', 'inherit']);
const COLOR_FUNCTIONS = new Set(['rgb', 'rgba', 'hsl', 'hsla', 'color']);
// Numbers inside these functions are colour channels or easing arguments, not sizes.
const NUMERIC_EXEMPT_FUNCTIONS = new Set([...COLOR_FUNCTIONS, 'cubic-bezier', 'steps']);
const LEGACY_PREFIXES = [
  '--ods-color-',
  '--ods-spacing-',
  '--ods-theme-',
  '--ods-border-radius-',
  '--ods-font-',
  '--ods-outline-',
  '--ods-form-',
];
const RAW_PROPERTY_PATTERNS = [
  /^margin(-|$)/,
  /^padding(-|$)/,
  /^inset(-|$)/,
  /^(top|right|bottom|left|gap|row-gap|column-gap|border-radius|box-shadow|font-family|font-weight)$/,
  /^(z-index|opacity|animation-duration|width|height|flex-basis)$/,
  /^border(-(top|right|bottom|left|start|end|block|inline))?$/,
  /^border(-[a-z-]+)?-width$/,
  /^outline(-|$)/,
  /^transition(-|$)/,
  /^(min|max)-/,
  /^grid-template(-|$)/,
];
const TYPOGRAPHY_PROPERTIES = new Set(['font-size', 'line-height', 'font']);
const ODS_STYLE_MODULE = '@ovhcloud/ods-react/style';
const LAYOUT_MODULE_PATTERN = /(^|\/)styles\/layout$/;
const LAYOUT_FILE_PATTERN = /(^|\/)styles\/_layout\.scss$/;
const USE_PATTERN = /^(['"])(.+?)\1(?:\s+as\s+([\w-]+))?/;
const PERCENT_OR_VIEWPORT_UNITS = new Set(['%', 'fr', 'vw', 'vh']);

const TOKEN_PATTERNS = {
  string: /"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'/y,
  interpolation: /#\{[^}]*\}/y,
  var: /var\(\s*(--[\w-]+)/y,
  nsvar: /([A-Za-z_][\w-]*)\.\$([\w-]+)/y,
  svar: /\$[\w-]+/y,
  hex: /#[0-9a-fA-F]{3,8}(?![\w-])/y,
  number: /[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?(%|[a-zA-Z]+)?/y,
  ident: /-{0,2}[A-Za-z_][\w-]*/y,
};

/**
 * Splits a declaration value into tokens. Identifiers, custom property names and Sass variables
 * are consumed whole, so a colour word or a digit inside them is never read as a value.
 */
function tokenize(value) {
  const tokens = [];
  const openFunctions = [];
  const containingTokenIds = new Set();
  let nextFunctionId = 0;
  let lastIdent = null;
  let position = 0;

  const addToken = (kind, start, end, details = {}) => {
    const token = {
      kind,
      text: value.slice(start, end),
      start,
      end,
      functions: openFunctions.map((fn) => fn.name),
      functionIds: openFunctions.map((fn) => fn.id),
      ...details,
    };
    tokens.push(token);
    if (kind === 'var' || kind === 'nsvar' || kind === 'svar' || kind === 'interpolation') {
      token.functionIds.forEach((id) => containingTokenIds.add(id));
    }
    return token;
  };

  const match = (kind, start) => {
    TOKEN_PATTERNS[kind].lastIndex = start;
    return TOKEN_PATTERNS[kind].exec(value);
  };

  while (position < value.length) {
    const char = value[position];

    if (char === '(') {
      const adjacent = lastIdent !== null && lastIdent.end === position;
      openFunctions.push({ name: adjacent ? lastIdent.name.toLowerCase() : '', id: nextFunctionId++ });
      lastIdent = null;
      position += 1;
      continue;
    }
    if (char === ')') {
      openFunctions.pop();
      lastIdent = null;
      position += 1;
      continue;
    }

    const string = match('string', position);
    if (string) {
      position += string[0].length;
      lastIdent = null;
      continue;
    }

    const interpolation = match('interpolation', position);
    if (interpolation) {
      addToken('interpolation', position, position + interpolation[0].length);
      position += interpolation[0].length;
      lastIdent = null;
      continue;
    }

    const variable = match('var', position);
    if (variable) {
      openFunctions.push({ name: 'var', id: nextFunctionId++ });
      addToken('var', position, position + variable[0].length, { name: variable[1] });
      position += variable[0].length;
      lastIdent = null;
      continue;
    }

    const namespacedVariable = match('nsvar', position);
    if (namespacedVariable) {
      addToken('nsvar', position, position + namespacedVariable[0].length, {
        namespace: namespacedVariable[1],
        name: namespacedVariable[2],
      });
      position += namespacedVariable[0].length;
      lastIdent = null;
      continue;
    }

    const sassVariable = match('svar', position);
    if (sassVariable) {
      addToken('svar', position, position + sassVariable[0].length, { name: sassVariable[0].slice(1) });
      position += sassVariable[0].length;
      lastIdent = null;
      continue;
    }

    const hex = match('hex', position);
    if (hex) {
      addToken('color', position, position + hex[0].length);
      position += hex[0].length;
      lastIdent = null;
      continue;
    }

    const number = match('number', position);
    if (number) {
      addToken('number', position, position + number[0].length, {
        unit: number[1] ?? '',
        number: Number(number[0].replace(/[a-zA-Z%]+$/, '')),
        isFirstRepeatArgument: /repeat\(\s*$/i.test(value.slice(0, position)),
      });
      position += number[0].length;
      lastIdent = null;
      continue;
    }

    const ident = match('ident', position);
    if (ident) {
      const name = ident[0];
      const followedByParenthesis = value[position + name.length] === '(';
      const lower = name.toLowerCase();
      const isColor =
        (followedByParenthesis && COLOR_FUNCTIONS.has(lower)) ||
        (!followedByParenthesis && NAMED_COLORS.has(lower) && !NON_COLOR_KEYWORDS.has(lower));
      if (isColor) {
        addToken('color', position, position + name.length);
      } else {
        addToken('ident', position, position + name.length, { name: lower });
      }
      lastIdent = { name, end: position + name.length };
      position += name.length;
      continue;
    }

    lastIdent = null;
    position += 1;
  }

  // A calc() counts as holding a token when a token sits anywhere inside it.
  const calcHoldsToken = (token) =>
    token.functions.some((name, index) => name === 'calc' && containingTokenIds.has(token.functionIds[index]));

  return { tokens, calcHoldsToken };
}

function countNewlines(text) {
  return text.match(/\n/g)?.length ?? 0;
}

/** Line of a token: the line where its text starts plus the newlines of the text before the token. */
function lineOf(text, startLine, offset) {
  return startLine + countNewlines(text.slice(0, offset));
}

function isRawProperty(property) {
  return RAW_PROPERTY_PATTERNS.some((pattern) => pattern.test(property));
}

/** Returns the violations of one declaration value; raw-value is reported once per declaration. */
function checkValue({ value, property, raw, typography, context, file, line }) {
  const violations = [];
  const report = (rule, token, text) =>
    violations.push({ file, line: lineOf(value, line, token?.start ?? 0), rule, value: text ?? token.text });

  const { tokens, calcHoldsToken } = tokenize(value);
  const reportedTokens = new Set();

  for (const token of tokens) {
    if (token.kind === 'color') {
      report('color-literal', token);
    } else if (token.kind === 'var') {
      const name = token.name;
      if (LEGACY_PREFIXES.some((prefix) => name.startsWith(prefix))) {
        report('legacy-token', token);
        reportedTokens.add(token);
      } else if (!name.startsWith('--ods-')) {
        if (!context.localCustomProperties.has(name)) {
          report('foreign-property', token);
          reportedTokens.add(token);
        }
      } else if (context.knownTokens && !context.knownTokens.has(name)) {
        report('unknown-token', token);
        reportedTokens.add(token);
      }
    }
  }

  let rawReported = false;
  const reportRaw = (token) => {
    if (!rawReported) {
      rawReported = true;
      report('raw-value', token);
    }
  };

  if (raw) {
    for (const token of tokens) {
      if (token.kind === 'nsvar') {
        if (!context.allowedNamespaces.has(token.namespace)) {
          reportRaw(token);
        }
      } else if (token.kind === 'svar') {
        // A local variable is reported at its own declaration, never at its use.
        if (!context.localSassVariables.has(token.name)) {
          reportRaw(token);
        }
      } else if (token.kind === 'number') {
        if (isNumberAllowed(token, property, calcHoldsToken)) {
          continue;
        }
        reportRaw(token);
      }
    }
  }

  if (typography) {
    const significant = tokens.filter((token) => token.kind !== 'string' && !reportedTokens.has(token));
    const isLayoutVariable =
      significant.length === 1 &&
      significant[0].kind === 'nsvar' &&
      context.layoutNamespaces.has(significant[0].namespace);
    if (significant.length > 0 && !isLayoutVariable) {
      report('typography', null, value.trim());
    }
  }

  return violations;
}

function isNumberAllowed(token, property, calcHoldsToken) {
  if (token.functions.some((name) => NUMERIC_EXEMPT_FUNCTIONS.has(name))) {
    return true;
  }
  if (token.number === 0 || PERCENT_OR_VIEWPORT_UNITS.has(token.unit)) {
    return true;
  }
  if (token.unit === '' && calcHoldsToken(token)) {
    return true;
  }
  if (property.startsWith('grid-template') && token.isFirstRepeatArgument) {
    return token.unit === '' && Number.isInteger(token.number) && token.number > 0;
  }
  if (property === 'opacity') {
    return token.unit === '' && (token.number === 0 || token.number === 1);
  }
  if (property === 'z-index') {
    return token.unit === '' && [0, 1, -1].includes(token.number);
  }
  return false;
}

/** Media query parameters: px, rem, em and bare numbers are raw values. */
function checkMediaParameters({ params, file, line }) {
  const violations = [];
  const { tokens } = tokenize(params);
  for (const token of tokens) {
    if (token.kind === 'number' && token.number !== 0 && !PERCENT_OR_VIEWPORT_UNITS.has(token.unit)) {
      violations.push({ file, line: lineOf(params, line, token.start), rule: 'raw-value', value: token.text });
    }
  }
  return violations;
}

/**
 * Checks one stylesheet and returns its violations, sorted by position.
 *
 * @param {string} source the Sass source
 * @param {string} file the path reported in the violations and used to recognise the layout module
 * @param {Set<string>} [knownTokens] the v20 token names; when omitted, `unknown-token` is not checked
 * @returns {{ file: string, line: number, rule: string, value: string }[]}
 */
export function checkStylesheet(source, file, knownTokens) {
  const root = postcssScss.parse(source, { from: file });
  const normalizedFile = file.replaceAll('\\', '/');
  const isLayoutFile = LAYOUT_FILE_PATTERN.test(normalizedFile);

  const context = {
    knownTokens,
    localCustomProperties: new Set(),
    localSassVariables: new Set(),
    layoutNamespaces: new Set(),
    allowedNamespaces: new Set(),
  };
  const referencedCustomProperties = new Set();
  const declarations = [];

  root.walkAtRules('use', (rule) => {
    const match = USE_PATTERN.exec(rule.params);
    if (!match) {
      return;
    }
    const [, , modulePath, alias] = match;
    const namespace = alias ?? modulePath.split('/').pop();
    if (LAYOUT_MODULE_PATTERN.test(modulePath)) {
      context.layoutNamespaces.add(namespace);
      context.allowedNamespaces.add(namespace);
    } else if (modulePath === ODS_STYLE_MODULE) {
      context.allowedNamespaces.add(namespace);
    }
  });

  root.walkDecls((decl) => {
    declarations.push(decl);
    if (decl.prop.startsWith('--')) {
      context.localCustomProperties.add(decl.prop);
    } else if (decl.prop.startsWith('$')) {
      context.localSassVariables.add(decl.prop.slice(1));
    }
    for (const match of decl.value.matchAll(/var\(\s*(--[\w-]+)/g)) {
      if (!match[1].startsWith('--ods-')) {
        referencedCustomProperties.add(match[1]);
      }
    }
  });

  const violations = [];
  for (const decl of declarations) {
    const property = decl.prop.toLowerCase();
    // The value starts after the property and the separator, which may span lines.
    const line = (decl.source?.start?.line ?? 1) + countNewlines(decl.raws.between ?? '');
    const base = { value: decl.value, file, line, context };

    if (property.startsWith('--')) {
      // A custom property the file consumes through a foreign name is checked as a padding.
      violations.push(
        ...checkValue({ ...base, property, raw: referencedCustomProperties.has(property), typography: false }),
      );
    } else if (property.startsWith('$')) {
      violations.push(...checkValue({ ...base, property, raw: !isLayoutFile, typography: false }));
    } else {
      violations.push(
        ...checkValue({
          ...base,
          property,
          raw: isRawProperty(property),
          typography: TYPOGRAPHY_PROPERTIES.has(property),
        }),
      );
    }
  }

  root.walkAtRules('media', (rule) => {
    const line = (rule.source?.start?.line ?? 1) + countNewlines(rule.raws.afterName ?? '');
    violations.push(...checkMediaParameters({ params: rule.params, file, line }));
  });

  return violations.sort((a, b) => a.line - b.line);
}

/** Loads the v20 token names from the themes build; fails when the build is missing. */
export function loadKnownTokens(themeDirectory = THEME_DIRECTORY) {
  const tokensFile = join(themeDirectory, 'light.tokens.json');
  const cssFile = join(themeDirectory, 'light.css');
  if (!existsSync(tokensFile) || !existsSync(cssFile)) {
    throw new Error(
      `Theme build not found in ${themeDirectory}. Run "pnpm --filter @ovhcloud/ods-themes run build:prod" first.`,
    );
  }
  const names = new Set();
  const tokens = JSON.parse(readFileSync(tokensFile, 'utf8'));
  for (const group of Object.values(tokens)) {
    Object.keys(group).forEach((name) => names.add(name));
  }
  postcss.parse(readFileSync(cssFile, 'utf8')).walkDecls(/^--/, (decl) => {
    names.add(decl.prop);
  });
  return names;
}

async function main(patterns) {
  const knownTokens = loadKnownTokens();
  const matches = await Promise.all(patterns.map((pattern) => glob(pattern, { nodir: true })));
  const files = [...new Set(matches.flat())].sort();
  if (files.length === 0) {
    console.log('check-tokens: 0 stylesheet checked');
  }

  let count = 0;
  for (const file of files) {
    const source = await readFile(file, 'utf8');
    for (const violation of checkStylesheet(source, file, knownTokens)) {
      console.log(`${violation.file}:${violation.line} ${violation.rule} ${violation.value}`);
      count += 1;
    }
  }
  if (count > 0) {
    console.error(`✗ ${count} token violation(s) in ${files.length} stylesheet(s)`);
    process.exitCode = 1;
  }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  main(process.argv.slice(2)).catch((error) => {
    console.error(`✗ ${error.message}`);
    process.exitCode = 1;
  });
}
