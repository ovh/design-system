/**
 * Server-side rendering check of the built @ovhcloud/ods-recipes bundle: every variant of every
 * recipe renders with react-dom/server, as a docs page or a consumer app rendering it on the
 * server would. A variant set to `() => null` (not written yet) renders nothing, which is fine.
 *
 * CSS imports are neutralized by a module loader hook, as a server bundler would do.
 *
 * Usage: node scripts/test-ssr.mjs   (from packages/ods-recipes, after build:prod)
 */
import { register } from 'node:module';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const cssHook = `
export async function load(url, context, nextLoad) {
  if (url.endsWith('.css')) {
    return { format: 'module', shortCircuit: true, source: '' };
  }
  return nextLoad(url, context);
}`;
register(`data:text/javascript,${encodeURIComponent(cssHook)}`);

const DIST = resolve(dirname(fileURLToPath(import.meta.url)), '../dist');
const { createElement: h } = await import('react');
const { renderToString } = await import('react-dom/server');
const recipes = await import(pathToFileURL(resolve(DIST, 'index.js')).href);

const failures = [];
let rendered = 0;
for (const [name, recipe] of Object.entries(recipes)) {
  if (!recipe || typeof recipe !== 'object' || !('CssModule' in recipe)) {
    continue;
  }
  for (const variant of ['CssModule', 'Tailwind']) {
    try {
      const html = renderToString(h(recipe[variant]));
      console.log(`  ok   ${name} ${variant}${html ? '' : ' (not written)'}`);
      rendered += html ? 1 : 0;
    } catch (error) {
      console.log(`  FAIL ${name} ${variant}: ${error.message}`);
      failures.push(`${name} ${variant}: ${error.message}`);
    }
  }
}

if (failures.length) {
  console.error(`\n✗ ${failures.length} recipe variant(s) fail to render on the server`);
  failures.forEach((failure) => console.error(`  - ${failure}`));
  process.exit(1);
}
if (!rendered) {
  console.error('\n✗ No recipe rendered: is dist built?');
  process.exit(1);
}
console.log(`\n✓ ${rendered} recipe variants render on the server`);
