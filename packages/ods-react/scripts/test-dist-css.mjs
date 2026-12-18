/**
 * Checks that the stylesheets of the built @ovhcloud/ods-react bundle declare no cascade layer
 * but the ods-* ones.
 *
 * A layer brought by a bundled dependency lands in the consumer's cascade, and a `base`,
 * `components` or `utilities` one breaks the builds that run Tailwind CSS v3, which requires
 * the matching `@tailwind` directive in the same file.
 *
 * Usage: node scripts/test-dist-css.mjs   (from packages/ods-react, after build:prod)
 */
import { readFileSync, readdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ASSETS = resolve(dirname(fileURLToPath(import.meta.url)), '../dist/assets');
const stylesheets = readdirSync(ASSETS).filter((file) => file.endsWith('.css')).sort();
const failures = [];

for (const file of stylesheets) {
  const css = readFileSync(resolve(ASSETS, file), 'utf8');

  for (const [, names] of css.matchAll(/@layer\b([^{;]*)/g)) {
    names.split(',')
      .map((name) => name.trim())
      .filter((name) => !name.startsWith('ods-'))
      .forEach((name) => failures.push(`${file}: @layer ${name || '(anonymous)'}`));
  }
}

if (failures.length) {
  console.error(`✗ ${failures.length} cascade layer(s) outside ods-* in dist/assets`);
  failures.forEach((failure) => console.error(`  - ${failure}`));
  process.exit(1);
}
console.log(`✓ ${stylesheets.length} stylesheets declare only ods-* cascade layers`);
