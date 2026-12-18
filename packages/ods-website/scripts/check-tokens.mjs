/**
 * Fails when a stylesheet of the package uses anything other than ODS v20 semantic tokens:
 * colour literals, v19 tokens, palette tokens, foreign custom properties, raw lengths, typography
 * written in the stylesheet, unknown tokens, a colour token of another role than the property it
 * paints, or a redefined ODS token.
 *
 * Usage: node scripts/check-tokens.mjs [--require-tokens] 'src/**\/*.scss'   (from packages/ods-website)
 *
 * Without the theme build, the rules that need its token names (unknown-token, token-redefinition)
 * are skipped with one warning; --require-tokens makes the missing build a failure instead.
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
const SYSTEM_COLORS = new Set(
  `accentcolor accentcolortext activeborder activecaption activetext appworkspace buttonborder buttonface
  buttontext captiontext field fieldtext graytext highlight highlighttext inactiveborder inactivecaption
  inactivecaptiontext infobackground infotext linktext mark marktext menu menutext scrollbar selecteditem
  selecteditemtext threeddarkshadow threedface threedhighlight threedlightshadow threedshadow canvas
  canvastext visitedtext window windowframe windowtext`.split(/\s+/),
);
const NON_COLOR_KEYWORDS = new Set(['transparent', 'currentcolor', 'inherit']);
const COLOR_FUNCTIONS = new Set(['rgb', 'rgba', 'hsl', 'hsla', 'hwb', 'lab', 'lch', 'oklab', 'oklch', 'color']);
// Keywords that stand for a raw width, and the CSS-wide keywords that do not.
const WIDTH_KEYWORDS = new Set(['thin', 'medium', 'thick']);
const CSS_WIDE_KEYWORDS = new Set(['inherit', 'initial', 'unset', 'revert', 'revert-layer']);
const VENDOR_PREFIX = /^-(webkit|moz|ms|o)-/;
const V20_TOKEN_NAME = /^--ods-(semantic|palette)-/;
const PALETTE_TOKEN_PREFIX = '--ods-palette-';
const SEMANTIC_COLOR_PREFIX = '--ods-semantic-color-';
// The public custom properties of the ODS link (ods-react/src/style/_link.scss): overrides read by the
// link, not tokens of the theme. The rich text follows them, so the token rule accepts them.
const ODS_COMPONENT_VARIABLES = new Set(['--ods-link-underline-thickness', '--ods-link-underline-thickness-hover']);
// The source measures of the layout module: the only raw values a stylesheet may declare.
const SOURCE_MEASURES = new Set([
  'website-container-max-width-tablet',
  'website-container-max-width-desktop',
  'website-container-max-width-large-screen',
  'website-content-max-width',
  'website-text-max-width',
  'website-aside-width',
  'website-display-font-size',
  'website-display-line-height',
]);
// The colour roles a colour property may take: the token family must match what the property paints.
const COLOR_ROLES_BY_PROPERTY = [
  { test: (property) => property === 'color', roles: ['content-'], label: 'a content colour' },
  { test: (property) => /^(background|background-color)$/.test(property), roles: ['surface-', 'interaction-'], label: 'a surface or interaction colour' },
  // A border shorthand takes a colour too; a width or a radius never names a colour token, so the family is enough.
  { test: (property) => /^border/.test(property), roles: ['border-'], label: 'a border colour' },
  { test: (property) => /^outline(-color)?$/.test(property), roles: ['border-', 'content-', 'focus'], label: 'a border, content or focus colour' },
];
// Numbers inside these functions are colour channels or easing arguments, not sizes.
const NUMERIC_EXEMPT_FUNCTIONS = new Set([...COLOR_FUNCTIONS, 'cubic-bezier', 'steps', 'scale', 'scalex', 'scaley', 'matrix']);
// Angles are not sizes: the rotation of a transform is read from its unit.
const ANGLE_UNITS = new Set(['deg', 'grad', 'rad', 'turn']);
// The names v20 removed, listed by themes/scripts/retired-tokens.txt (the list of the retired-token lint).
const RETIRED_TOKENS = new Set(
  readFileSync(join(dirname(fileURLToPath(import.meta.url)), '../../themes/scripts/retired-tokens.txt'), 'utf8')
    .split('\n')
    .filter(Boolean),
);
const RAW_PROPERTY_PATTERNS = [
  // The background shorthand takes a position and a size, as its long-hands do.
  /^(transform|translate|background|background-position|background-size)$/,
  /^margin(-|$)/,
  /^padding(-|$)/,
  /^inset(-|$)/,
  /^(top|right|bottom|left|gap|row-gap|column-gap|border-radius|box-shadow|font-family|font-weight)$/,
  /^(z-index|opacity|animation-duration|width|height|flex-basis|flex)$/,
  /^border(-[a-z-]+)?$/,
  /^outline(-|$)/,
  /^transition(-|$)/,
  /^animation(-|$)/,
  /^(min|max)-/,
  /^(inline-size|block-size)$/,
  /^grid-(template|auto-rows|auto-columns)(-|$)/,
  /^scroll-(margin|padding)(-|$)/,
  /^(text-shadow|filter|backdrop-filter|border-spacing|letter-spacing|word-spacing|text-indent)$/,
  // The text-decoration shorthand takes a thickness, as text-decoration-thickness does.
  /^text-(decoration|decoration-thickness|underline-offset)$/,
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
        (!followedByParenthesis && (NAMED_COLORS.has(lower) || SYSTEM_COLORS.has(lower)) && !NON_COLOR_KEYWORDS.has(lower));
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
function checkValue({ value, property, raw, typography, fontFamily = false, context, file, line }) {
  const violations = [];
  const report = (rule, token, text) =>
    violations.push({ file, line: lineOf(value, line, token?.start ?? 0), rule, value: text ?? token.text });

  // An interpolation is checked as the expression it holds; the replacement keeps the same length.
  const flat = value.replace(/#\{([^}]*)\}/g, (match, inner) => `  ${inner} `);
  const { tokens, calcHoldsToken } = tokenize(flat);
  const reportedTokens = new Set();

  for (const token of tokens) {
    if (token.kind === 'color') {
      report('color-literal', token);
    } else if (token.kind === 'var') {
      const name = token.name;
      if (RETIRED_TOKENS.has(name)) {
        report('legacy-token', token);
        reportedTokens.add(token);
      } else if (name.startsWith(PALETTE_TOKEN_PREFIX)) {
        // A palette token names a raw colour of the theme: a component or a page takes the semantic role instead.
        report('palette-token', token);
        reportedTokens.add(token);
      } else if (!name.startsWith('--ods-')) {
        if (!context.localCustomProperties.has(name)) {
          report('foreign-property', token);
          reportedTokens.add(token);
        }
      } else if (context.knownTokens && !context.knownTokens.has(name) && !ODS_COMPONENT_VARIABLES.has(name)) {
        report('unknown-token', token);
        reportedTokens.add(token);
      }
    }
  }

  checkColorRole({ tokens, property, report });

  let rawReported = false;
  const reportRaw = (token, text) => {
    if (!rawReported) {
      rawReported = true;
      report('raw-value', token, text);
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
      } else if (token.kind === 'ident' && isRawKeyword(property, token.name)) {
        reportRaw(token);
      }
    }
  }

  // A font name is a raw value, whether it is a keyword or a string: the family is a theme token, or inherited.
  if (fontFamily && !isFontFamilyAllowed(flat, context)) {
    reportRaw(null, value.trim());
  }

  if (typography) {
    const significant = tokens.filter((token) => token.kind !== 'string' && !reportedTokens.has(token));
    // A layout variable stands for a font size or a line height only when its name says so.
    const namesTypography = (name) => (typography === 'font-size' || typography === 'line-height') && name.includes(typography);
    const isLayoutVariable =
      significant.length === 1 &&
      significant[0].kind === 'nsvar' &&
      context.layoutNamespaces.has(significant[0].namespace) &&
      namesTypography(significant[0].name);
    if (significant.length > 0 && !isLayoutVariable) {
      report('typography', null, value.trim());
    }
  }

  return violations;
}

/** A semantic colour token must belong to the role family its property paints (content, surface, border...). */
function checkColorRole({ tokens, property, report }) {
  const rule = COLOR_ROLES_BY_PROPERTY.find((candidate) => candidate.test(property));
  if (!rule) {
    return;
  }
  for (const token of tokens) {
    if (token.kind !== 'var' || !token.name.startsWith(SEMANTIC_COLOR_PREFIX)) {
      continue;
    }
    const role = token.name.slice(SEMANTIC_COLOR_PREFIX.length);
    if (!rule.roles.some((prefix) => role.startsWith(prefix))) {
      report('color-role', token, `${token.name} is not ${rule.label}`);
    }
  }
}

function isNumberAllowed(token, property, calcHoldsToken) {
  if (token.functions.some((name) => NUMERIC_EXEMPT_FUNCTIONS.has(name))) {
    return true;
  }
  if (ANGLE_UNITS.has(token.unit)) {
    return true;
  }
  if (property === 'opacity') {
    return token.unit === '' && (token.number === 0 || token.number === 1);
  }
  if (token.number === 0 || PERCENT_OR_VIEWPORT_UNITS.has(token.unit)) {
    return true;
  }
  if (token.unit === '' && calcHoldsToken(token)) {
    return true;
  }
  if (property === 'flex') {
    // The grow and shrink factors of the flex shorthand are unitless; its basis is a length.
    return token.unit === '';
  }
  if (property.startsWith('grid-template') && token.isFirstRepeatArgument) {
    return token.unit === '' && Number.isInteger(token.number) && token.number > 0;
  }
  if (property === 'z-index') {
    return token.unit === '' && [0, 1, -1].includes(token.number);
  }
  return false;
}

/**
 * A font family is a CSS-wide keyword, or one `var()` and nothing else: an ODS token, or a custom property of the file,
 * whose own declaration is checked as a font family. No fallback and no list: each ODS family token holds a whole
 * stack that ends with a generic family, so a second family never applies, and a fallback applies only where the
 * theme lacks the token, as a raw font.
 */
function isFontFamilyAllowed(value, context) {
  const trimmed = value.trim();
  if (CSS_WIDE_KEYWORDS.has(trimmed.toLowerCase())) {
    return true;
  }
  const name = /^var\(\s*(--[\w-]+)\s*\)$/.exec(trimmed)?.[1];
  return name !== undefined && (name.startsWith('--ods-') || context.localCustomProperties.has(name));
}

/** Keywords that stand for a raw size: the thin, medium and thick widths, and a font weight by name. */
function isRawKeyword(property, name) {
  if (property === 'font-weight') {
    return !CSS_WIDE_KEYWORDS.has(name);
  }
  return /^(border|outline)/.test(property) && WIDTH_KEYWORDS.has(name);
}

/** Media and container query parameters: px, rem, em and bare numbers are raw values. */
function checkMediaParameters({ params, file, line, context }) {
  const violations = [];
  const { tokens } = tokenize(params);
  for (const token of tokens) {
    // A Sass variable hides its value from this check: only the ODS breakpoint variables are read here.
    const hidesValue = token.kind === 'svar' || (token.kind === 'nsvar' && !context.allowedNamespaces.has(token.namespace));
    const isRawNumber = token.kind === 'number' && token.number !== 0 && !PERCENT_OR_VIEWPORT_UNITS.has(token.unit);
    if (hidesValue || isRawNumber) {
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
  const localCustomPropertyValues = new Map();
  // The custom properties of the file that a font-family declaration reads, directly or through another one.
  const fontFamilyCustomProperties = new Set();
  const localReferences = (value) => [...value.matchAll(/var\(\s*(--[\w-]+)/g)].map((match) => match[1]).filter((name) => !name.startsWith('--ods-'));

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
      localCustomPropertyValues.set(decl.prop, [...(localCustomPropertyValues.get(decl.prop) ?? []), decl.value]);
    } else if (decl.prop.startsWith('$')) {
      context.localSassVariables.add(decl.prop.slice(1));
    } else if (decl.prop.toLowerCase().replace(VENDOR_PREFIX, '') === 'font-family') {
      localReferences(decl.value).forEach((name) => fontFamilyCustomProperties.add(name));
    }
    for (const match of decl.value.matchAll(/var\(\s*(--[\w-]+)/g)) {
      if (!match[1].startsWith('--ods-')) {
        referencedCustomProperties.add(match[1]);
      }
    }
  });

  for (const name of fontFamilyCustomProperties) {
    for (const value of localCustomPropertyValues.get(name) ?? []) {
      localReferences(value).forEach((reference) => fontFamilyCustomProperties.add(reference));
    }
  }

  const violations = [];
  for (const decl of declarations) {
    const name = decl.prop.toLowerCase();
    // A vendor-prefixed form of a property is checked as the property itself.
    const property = name.replace(VENDOR_PREFIX, '');
    // The value starts after the property and the separator, which may span lines.
    const line = (decl.source?.start?.line ?? 1) + countNewlines(decl.raws.between ?? '');
    const base = { value: decl.value, file, line, context };

    if (name.startsWith('--')) {
      // A local --ods-* property names a token or a component value: its raw values are always reported,
      // and a v20 token cannot be redefined. Any other custom property is checked where the file consumes it.
      if (V20_TOKEN_NAME.test(name) && knownTokens?.has(name)) {
        // The redefinition is the one report for the declaration: its value is not checked again.
        violations.push({ file, line, rule: 'token-redefinition', value: decl.prop });
        continue;
      }
      const raw = name.startsWith('--ods-') || referencedCustomProperties.has(name);
      violations.push(...checkValue({ ...base, property: name, raw, typography: null, fontFamily: fontFamilyCustomProperties.has(decl.prop) }));
    } else if (name.startsWith('$')) {
      // The layout module declares the source measures, and nothing else may hold a raw value.
      const isSourceMeasure = isLayoutFile && SOURCE_MEASURES.has(name.slice(1));
      violations.push(...checkValue({ ...base, property, raw: !isSourceMeasure, typography: null }));
    } else {
      violations.push(
        ...checkValue({
          ...base,
          property,
          raw: isRawProperty(property),
          typography: TYPOGRAPHY_PROPERTIES.has(property) ? property : null,
          fontFamily: property === 'font-family',
        }),
      );
    }
  }

  root.walkAtRules(/^(media|container)$/, (rule) => {
    const line = (rule.source?.start?.line ?? 1) + countNewlines(rule.raws.afterName ?? '');
    violations.push(...checkMediaParameters({ params: rule.params, file, line, context }));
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

/**
 * Checks the stylesheets matched by the patterns. The rules that need the v20 token names
 * (unknown-token, token-redefinition) run only when the theme build exists: without it they are
 * skipped with one warning, or the call fails when requireTokens is set.
 *
 * @returns {Promise<{ files: number, violations: { file: string, line: number, rule: string, value: string }[] }>}
 */
export async function checkFiles(patterns, { requireTokens = false, themeDirectory = THEME_DIRECTORY, warn = console.warn } = {}) {
  const themeBuilt = existsSync(join(themeDirectory, 'light.tokens.json')) && existsSync(join(themeDirectory, 'light.css'));
  if (!themeBuilt && requireTokens) {
    loadKnownTokens(themeDirectory);
  }
  if (!themeBuilt) {
    warn(`check-tokens: warning: no theme build in ${themeDirectory}, unknown-token and token-redefinition are skipped (run "pnpm --filter @ovhcloud/ods-themes run build:prod")`);
  }
  const knownTokens = themeBuilt ? loadKnownTokens(themeDirectory) : undefined;

  const matches = await Promise.all(patterns.map((pattern) => glob(pattern, { nodir: true })));
  const files = [...new Set(matches.flat())].sort();
  const violations = [];
  for (const file of files) {
    const source = await readFile(file, 'utf8');
    violations.push(...checkStylesheet(source, file, knownTokens));
  }
  return { files: files.length, violations };
}

async function main(args) {
  const requireTokens = args.includes('--require-tokens');
  const patterns = args.filter((arg) => arg !== '--require-tokens');
  const { files, violations } = await checkFiles(patterns, { requireTokens });
  if (files === 0) {
    console.log('check-tokens: 0 stylesheet checked');
  }
  for (const violation of violations) {
    console.log(`${violation.file}:${violation.line} ${violation.rule} ${violation.value}`);
  }
  if (violations.length > 0) {
    console.error(`✗ ${violations.length} token violation(s) in ${files} stylesheet(s)`);
    process.exitCode = 1;
  }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  main(process.argv.slice(2)).catch((error) => {
    console.error(`✗ ${error.message}`);
    process.exitCode = 1;
  });
}
