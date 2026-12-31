#! /usr/bin/env node

/*
 * Checks the WCAG contrast ratio of the semantic color pairs a theme relies on, from the `root`
 * object of a generated tokens.json. A pair whose colors are not both 3- or 6-digit hex literals
 * (an alpha channel, a color function) is reported as SKIP and fails the check: a
 * listed pair must be computable. A token key missing from `root` is a MISSING pair and fails too, so
 * a renamed token cannot pass silently.
 *
 * A failing pair is printed on stderr, as `<theme> KO <ratio> <fg> on <bg> (min <n>)`, or as
 * `<theme> MISSING|SKIP <fg> on <bg> (...)`; a passing one is printed on stdout with --verbose only, as
 * `<theme> OK <ratio> <fg> on <bg> (min <n>)`. <theme> is the theme name, or the path of the
 * tokens.json relative to the current directory. The ratio is floored (not rounded) to 2 decimals and
 * judged on that printed value, so a KO never prints as its minimum. Names are written without the
 * `--ods-semantic-color-` prefix. The exit code is 1 if any pair is KO, MISSING or SKIP, or if a file
 * cannot be read or parsed; every file is checked before exiting.
 *
 * A pair can name a component token that draws its foreground in place of the semantic one. The
 * tokens.json holds `:root` only, so the check reads that token from the theme's stylesheet, next to
 * the tokens.json (`<mode>.css`): when the theme declares it, the pair is judged on its value and
 * printed under its name; when it does not, the component reads the semantic token, judged as is.
 *
 * Usage: node scripts/check-contrast.js [--verbose] <theme | tokens.json> [...]
 * A theme is one of the `./<theme>/tokens` exports of package.json (white-label, aluminium-dark...).
 */

const fs = require('fs');
const path = require('path');
const postcss = require('postcss');
const { resolveValue } = require('./resolve-tokens');
const { themes } = require('./themes');

const PREFIX = '--ods-semantic-color-';

/* The pairs the white label relies on, not every pair a component draws. Body text and headings on the
   surfaces they sit on, the visited link on the page, the ink of each tinted surface (neutral, brand,
   selection, accent, status), the ink of each solid that carries text (brand, control, selection,
   neutral, critical, accent), the status inks on the page, on a hovered row and on the selection, the
   warning ink on the header, and the non-text parts that WCAG 1.4.11 asks 3:1 of (control borders, solid fills, the
   focus ring). No component writes on the information, success and warning solids, so their inks are
   not listed. The accent solid pair is kept although no component reads `content-on-accent-solid` yet. */
const CONTRAST_PAIRS = [
  { fg: 'content-text', bg: 'surface-page', min: 4.5 },
  { fg: 'content-text', bg: 'surface-raised', min: 4.5 },
  { fg: 'content-heading', bg: 'surface-page', min: 4.5 },
  { fg: 'content-placeholder', bg: 'surface-control', min: 4.5 },
  // The days of the other months in the Datepicker calendar.
  { fg: 'content-placeholder', bg: 'surface-overlay', min: 4.5 },
  { fg: 'content-brand', bg: 'surface-raised', min: 4.5 },
  { fg: 'interaction-brand-visited', bg: 'surface-page', min: 4.5 },
  { fg: 'content-on-brand-solid', bg: 'surface-brand', min: 4.5 },
  { fg: 'content-on-control-solid', bg: 'surface-control-solid', min: 4.5 },
  { fg: 'content-on-neutral', bg: 'surface-neutral-subtle', min: 4.5 },
  { fg: 'content-on-brand', bg: 'interaction-brand-subtle-hover', min: 4.5 },
  { fg: 'content-on-selected', bg: 'surface-selected', min: 4.5 },
  { fg: 'content-on-selected-solid', bg: 'surface-selected-solid', min: 4.5 },
  { fg: 'content-on-neutral-solid', bg: 'surface-neutral', min: 4.5 },
  { fg: 'content-on-critical-solid', bg: 'surface-critical', min: 4.5 },
  { fg: 'content-on-information', bg: 'surface-information-subtle', min: 4.5 },
  { fg: 'content-on-success', bg: 'surface-success-subtle', min: 4.5 },
  { fg: 'content-on-warning', bg: 'surface-warning-subtle', min: 4.5 },
  { fg: 'content-on-critical', bg: 'surface-critical-subtle', min: 4.5 },
  { fg: 'content-information', bg: 'surface-page', min: 4.5 },
  { fg: 'content-success', bg: 'surface-page', min: 4.5 },
  { fg: 'content-warning', bg: 'surface-page', min: 4.5 },
  { fg: 'content-critical', bg: 'surface-page', min: 4.5 },
  { fg: 'content-critical', bg: 'surface-raised', min: 4.5 },
  { fg: 'content-text', bg: 'interaction-highlight', min: 4.5 },
  { fg: 'content-text', bg: 'interaction-selected-highlight', min: 4.5 },
  { fg: 'content-information', bg: 'interaction-highlight', min: 4.5 },
  { fg: 'content-success', bg: 'interaction-highlight', min: 4.5 },
  { fg: 'content-warning', bg: 'interaction-highlight', min: 4.5 },
  // The error ink of a hovered FileUpload row, which a theme may set apart from content-critical.
  {
    fg: 'content-critical',
    bg: 'interaction-highlight',
    min: 4.5,
    component: { name: 'file-upload', token: '--ods-file-upload-item-text-color-critical-hover' },
  },
  { fg: 'content-information', bg: 'surface-selected', min: 4.5 },
  { fg: 'content-success', bg: 'surface-selected', min: 4.5 },
  { fg: 'content-warning', bg: 'surface-selected', min: 4.5 },
  { fg: 'content-critical', bg: 'surface-selected', min: 4.5 },
  { fg: 'content-warning', bg: 'surface-header', min: 4.5 },
  { fg: 'border-control', bg: 'surface-control', min: 3 },
  // The invalid control in a selected Tile.
  { fg: 'border-critical', bg: 'surface-selected-subtle', min: 3 },
  { fg: 'surface-brand', bg: 'surface-page', min: 3 },
  { fg: 'surface-control-solid', bg: 'surface-page', min: 3 },
  { fg: 'border-brand-minor', bg: 'surface-page', min: 3 },
  { fg: 'content-on-accent', bg: 'surface-accent-subtle', min: 4.5 },
  { fg: 'content-on-accent-solid', bg: 'surface-accent', min: 4.5 },
  // Not a WCAG rule, and not from a standard: an empirical floor so that the hover of a solid brand
  // control stays visibly different from its rest state.
  { fg: 'interaction-brand-hover', bg: 'surface-brand', min: 1.2 },
  // `focus` is the token `--ods-semantic-color-focus`, not a surface.
  { fg: 'focus', bg: 'surface-page', min: 3 },
  { fg: 'focus', bg: 'surface-raised', min: 3 },
];

const HEX = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i;

function toRgb(value) {
  if (typeof value !== 'string' || !HEX.test(value.trim())) {
    return null;
  }

  let digits = value.trim().slice(1);
  if (digits.length === 3) {
    digits = digits
      .split('')
      .map((digit) => digit + digit)
      .join('');
  }

  return [0, 2, 4].map((offset) => parseInt(digits.slice(offset, offset + 2), 16));
}

// WCAG 2.x relative luminance of an sRGB color.
function luminance(rgb) {
  const [r, g, b] = rgb.map((channel) => {
    const srgb = channel / 255;
    return srgb <= 0.03928 ? srgb / 12.92 : ((srgb + 0.055) / 1.055) ** 2.4;
  });

  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrastRatio(first, second) {
  const [lighter, darker] = [luminance(first), luminance(second)].sort((a, b) => b - a);

  return (lighter + 0.05) / (darker + 0.05);
}

function readRoot(file) {
  try {
    const { root } = JSON.parse(fs.readFileSync(file, 'utf8'));

    if (root && typeof root === 'object') {
      return root;
    }

    console.error(`ERROR ${file}: no \`root\` object`);
  } catch (error) {
    console.error(`ERROR ${file}: ${error.message}`);
  }

  return null;
}

// The component tokens a stylesheet declares, by component: the last declaration of a rule scoped to
// `[data-ods='<name>']`, its var() resolved against the `root` of the tokens.json.
function readComponentTokens(cssFile, root) {
  const tokens = {};

  try {
    postcss.parse(fs.readFileSync(cssFile, 'utf8')).walkRules((rule) => {
      // The minified stylesheet drops the quotes of the attribute value.
      const component = rule.selector.match(/\[data-ods=['"]?([^'"\]]+)['"]?\]/)?.[1];

      if (component) {
        rule.walkDecls(/^--/, (decl) => {
          tokens[component] ??= {};
          tokens[component][decl.prop] = resolveValue(decl.value.trim(), (name) => root[name], new Set([decl.prop]));
        });
      }
    });
  } catch (error) {
    console.error(`ERROR ${cssFile}: ${error.message}`);
    return null;
  }

  return tokens;
}

function checkFile(file, cssFile, label, verbose) {
  const root = readRoot(file);

  if (!root) {
    return true;
  }

  const componentTokens = CONTRAST_PAIRS.some(({ component }) => component) ? readComponentTokens(cssFile, root) : {};

  if (!componentTokens) {
    return true;
  }

  let failed = false;

  for (const { fg: semanticFg, bg, min, component } of CONTRAST_PAIRS) {
    const override = component && componentTokens[component.name]?.[component.token];
    const fg = override ? component.token.replace(/^--ods-/, '') : semanticFg;
    const fgKey = `${PREFIX}${semanticFg}`;
    const bgKey = `${PREFIX}${bg}`;
    const missingKeys = [fgKey, bgKey].filter((key) => !(key in root));

    if (missingKeys.length > 0) {
      console.error(`${label} MISSING ${fg} on ${bg} (${missingKeys.join(', ')} not in root)`);
      failed = true;
      continue;
    }

    const fgRgb = toRgb(override ?? root[fgKey]);
    const bgRgb = toRgb(root[bgKey]);

    if (!fgRgb || !bgRgb) {
      console.error(`${label} SKIP ${fg} on ${bg} (min ${min})`);
      failed = true;
      continue;
    }

    const floored = Math.floor(contrastRatio(fgRgb, bgRgb) * 100) / 100;
    const status = floored >= min ? 'OK' : 'KO';
    failed ||= status === 'KO';

    if (status === 'KO') {
      console.error(`${label} KO ${floored.toFixed(2)} ${fg} on ${bg} (min ${min})`);
    } else if (verbose) {
      console.log(`${label} OK ${floored.toFixed(2)} ${fg} on ${bg} (min ${min})`);
    }
  }

  return failed;
}

function main(args) {
  const verbose = args.includes('--verbose');
  const targets = args.filter((arg) => arg !== '--verbose');

  if (targets.length === 0) {
    console.error('Usage: node scripts/check-contrast.js [--verbose] <theme | tokens.json> [...]');
    return 1;
  }

  let failed = false;

  for (const target of targets) {
    const theme = themes().find(({ name }) => name === target);
    const file = theme ? theme.tokens : path.resolve(target);
    const cssFile = theme ? theme.css : file.replace(/\.tokens\.json$/, '.css');

    failed = checkFile(file, cssFile, theme ? theme.name : path.relative(process.cwd(), file), verbose) || failed;
  }

  return failed ? 1 : 0;
}

process.exitCode = main(process.argv.slice(2));
