/**
 * Server-side rendering check of the built @ovhcloud/ods-website bundle.
 *
 * Runs in plain Node (no DOM) against dist/: every example of every WEBSITE_ENTRIES entry
 * must render to a non-empty string with react-dom/server `renderToStaticMarkup`.
 *
 * CSS imports injected by vite-plugin-lib-inject-css are neutralized by a module loader hook,
 * as a server bundler would do.
 *
 * Usage: node scripts/test-ssr.mjs   (from packages/ods-website, after build:prod)
 */
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

import { registerCssHook } from './register-css-hook.mjs';

registerCssHook();

const DIST = resolve(dirname(fileURLToPath(import.meta.url)), '../dist');

const { createElement } = await import('react');
const { renderToStaticMarkup } = await import('react-dom/server');
const { WEBSITE_ENTRIES } = await import(pathToFileURL(resolve(DIST, 'index.js')).href);

const failures = [];
let renders = 0;

for (const [reactTag, entry] of Object.entries(WEBSITE_ENTRIES)) {
  for (const [variant, props] of Object.entries(entry.examples)) {
    const label = `${reactTag} / ${variant}`;
    try {
      const html = renderToStaticMarkup(createElement(entry.Component, props));
      if (!html) {
        throw new Error('the render is an empty string');
      }
      renders += 1;
      console.log(`  ok   ${label}`);
    } catch (error) {
      failures.push(`${label}: ${error.message}`);
      console.log(`  FAIL ${label}: ${error.message}`);
    }
  }
}

if (failures.length) {
  console.error(`\n✗ ${failures.length} render(s) failed`);
  process.exit(1);
}
console.log(`\n${renders} renders`);
