#! /usr/bin/env node

/*
 * Writes theme.css, the Tailwind v4 @theme block that maps utilities to the ODS semantic tokens, and
 * ods-tailwind.preset.cjs, the same mapping as a Tailwind v3 preset, which the docs offer to download.
 *
 * Read from the default theme's tokens.json: every theme declares the same semantic tokens (the
 * themes build checks it), with its own values. The block
 * points at the tokens (`inline`, so that each utility reads the ODS variable where it is used),
 * never at their values, so one file serves every theme and follows a theme switch.
 */
const fs = require('fs');
const path = require('path');

const OUTPUT = path.resolve(__dirname, '..', 'theme.css');
/* Not tailwind.config.*, the names Tailwind v3 and its IntelliSense pick up as a project's own
   configuration. CommonJS, as most v3 configurations are: a config of either module type can
   require() or import a .cjs file, while a require() of an ES module gives { default }, no utility. */
const V3_OUTPUT = path.resolve(__dirname, '..', 'ods-tailwind.preset.cjs');
const PREFIX = '--ods-semantic-';

/* ODS token family → Tailwind theme namespace. The `ods-` prefix keeps them apart from the
   Tailwind defaults (bg-ods-surface-page next to bg-white). The palette is left out: a palette step
   carries no role, and the components read only the semantic tokens. A new namespace also needs its
   Tailwind v3 key in V3_KEYS. */
const NAMESPACES = [
  { family: 'color-', namespace: 'color' },
  { family: 'size-radius-', namespace: 'radius' },
  { family: 'shadow-', namespace: 'shadow' },
  { family: 'font-family-', namespace: 'font' },
  { family: 'font-weight-', namespace: 'font-weight' },
  { family: 'size-space-', namespace: 'spacing' },
  // Three families share the spacing namespace: block- and inline- keep the sizes recognisable
  // (h-ods-block-md, not h-ods-md).
  { family: 'size-block-size-', namespace: 'spacing', rename: (name) => `block-${name}` },
  { family: 'size-inline-size-', namespace: 'spacing', rename: (name) => `inline-${name}` },
  // No trailing dash, to take the bare --ods-semantic-motion-easing too, as ease-ods-default.
  { family: 'motion-easing', namespace: 'ease', rename: (name) => name.replace(/^-/, '') || 'default' },
];

/* Families with no Tailwind theme namespace, or none worth a utility: color-shadow-* only tint the
   shadow tokens, and the others are read with the variable shorthand (z-(--ods-semantic-z-index-modal),
   duration-(--ods-semantic-motion-duration-fast)…), as the guide says. A family that is in neither
   list fails the build, so that a new one is mapped or left out on purpose. */
const LEFT_OUT = ['color-shadow-', 'border-thickness', 'border-focus-', 'opacity-', 'motion-duration-', 'z-index-'];

/* Tailwind derives one class prefix from several namespaces: font-ods-x reads --font-ods-x and
   --font-weight-ods-x alike. Two tokens that end on the same class are a collision too. */
const CLASS_OF = { 'font-weight': 'font' };

/* The ODS tokens a utility reads, as { namespace, key, token }: --color-ods-surface-raised (v4) and
   colors['ods-surface-raised'] (v3) both come from the same entry. */
function mappedTokens(tokens) {
  const entries = [];
  const seen = new Map();

  for (const token of Object.keys(tokens).filter((name) => name.startsWith(PREFIX)).sort()) {
    const name = token.slice(PREFIX.length);
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(name)) {
      throw new Error(`${token} is not a valid token name`);
    }
    if (LEFT_OUT.some((family) => name.startsWith(family))) {
      continue;
    }
    const entry = NAMESPACES.find(({ family }) => name.startsWith(family));
    if (!entry) {
      throw new Error(`${token} is in no known family: map it in NAMESPACES or leave it out in LEFT_OUT`);
    }
    const rest = name.slice(entry.family.length);
    const key = entry.rename ? entry.rename(rest) : rest;
    const utilityClass = `${CLASS_OF[entry.namespace] ?? entry.namespace}-ods-${key}`;
    if (seen.has(utilityClass)) {
      throw new Error(`${token} and ${seen.get(utilityClass)} both give ${utilityClass}`);
    }
    seen.set(utilityClass, token);
    entries.push({ key, namespace: entry.namespace, token });
  }
  return entries;
}

function themeVariables(entries) {
  const lines = entries.map(({ key, namespace, token }) => `  --${namespace}-ods-${key}: var(${token});`);

  /* The fonts of the page: the Tailwind preflight sets them on html, and the ODS components inherit
     them, the overlays a portal mounts under body included. */
  lines.push(`  --default-font-family: var(${PREFIX}font-family-body);`);
  lines.push(`  --default-mono-font-family: var(${PREFIX}font-family-code);`);
  return lines;
}

/* Tailwind v4 namespace → Tailwind v3 theme key, for the configuration the docs offer to download. */
const V3_KEYS = {
  color: 'colors',
  ease: 'transitionTimingFunction',
  font: 'fontFamily',
  'font-weight': 'fontWeight',
  radius: 'borderRadius',
  shadow: 'boxShadow',
  spacing: 'spacing',
};

/* The same utilities for Tailwind v3, as a preset: a preset's theme.extend merges with the app's own,
   where a spread configuration would lose it. No content and no corePlugins, which are the app's.
   sans and mono are the page fonts, as --default-font-family in theme.css: the v3 preflight sets
   them on html and code. */
function v3Preset(entries) {
  const groups = {
    fontFamily: [
      `        sans: 'var(${PREFIX}font-family-body)',`,
      `        mono: 'var(${PREFIX}font-family-code)',`,
    ],
  };
  for (const { key, namespace, token } of entries) {
    if (!V3_KEYS[namespace]) {
      throw new Error(`${token}: the ${namespace} namespace has no Tailwind v3 key in V3_KEYS`);
    }
    (groups[V3_KEYS[namespace]] ??= []).push(`        'ods-${key}': 'var(${token})',`);
  }
  return [
    '// The OVHcloud Design System utilities for Tailwind CSS v3: bg-ods-surface-raised, rounded-ods-container…',
    '// Each one reads an ODS semantic token, so it follows the theme the page loads. Generated from the ODS',
    '// tokens: take a new copy for a new ODS version rather than edit it. Setup: the Tailwind CSS guide of',
    '// the ODS documentation.',
    "/** @type {import('tailwindcss').Config} */",
    'module.exports = {',
    '  theme: {',
    '    extend: {',
    ...Object.keys(groups).sort().flatMap((group) => [`      ${group}: {`, ...groups[group], '      },']),
    '    },',
    '  },',
    '};',
    '',
  ].join('\n');
}

function main() {
  const { root } = JSON.parse(fs.readFileSync(require.resolve('@ovhcloud/ods-themes/default/tokens'), 'utf8'));
  const entries = mappedTokens(root);
  const lines = themeVariables(entries);

  fs.writeFileSync(OUTPUT, [
    '/* The OVHcloud Design System utilities for Tailwind CSS v4: bg-ods-surface-raised, rounded-ods-container…',
    '   Each one reads an ODS semantic token, so it follows the theme the page loads. Generated from the ODS',
    '   tokens by @ovhcloud/ods-tailwind (scripts/generate-theme.js): take a new copy rather than edit it. */',
    '@theme inline {',
    ...lines,
    '}',
    '',
  ].join('\n'));
  console.log(`theme.css: ${lines.length} theme variables`);

  fs.writeFileSync(V3_OUTPUT, v3Preset(entries));
  console.log(`${path.basename(V3_OUTPUT)}: ${entries.length} theme entries`);
}

if (require.main === module) {
  main();
}

module.exports = { LEFT_OUT, NAMESPACES, V3_KEYS, mappedTokens, themeVariables, v3Preset };
