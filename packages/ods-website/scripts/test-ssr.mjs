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

const escapeHtml = (text) => text
  .replaceAll('&', '&amp;')
  .replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;')
  .replaceAll('"', '&quot;')
  .replaceAll("'", '&#x27;');

/**
 * What the static HTML of an example must hold, with no JavaScript: one details per FAQ item and its answer,
 * the search form that submits to its action with a named input, and the src of every media.
 */
const contentProblems = (props, html) => {
  const problems = [];
  if (Array.isArray(props.items)) {
    const detailsCount = html.match(/<details/g)?.length ?? 0;
    if (detailsCount !== props.items.length) {
      problems.push(`${detailsCount} <details for ${props.items.length} items`);
    }
    for (const item of props.items) {
      if (typeof item.answer === 'string' && !html.includes(escapeHtml(item.answer))) {
        problems.push(`the answer "${item.answer}" is missing`);
      }
    }
  }
  if (props.variant === 'search') {
    const inputName = props.inputName ?? 'q';
    if (!/<form\b/.test(html)) {
      problems.push('no <form');
    }
    if (!html.includes('method="get"')) {
      problems.push('no method="get"');
    }
    if (!html.includes(`action="${escapeHtml(props.action)}"`)) {
      problems.push(`no action="${props.action}"`);
    }
    if (!html.includes(`name="${inputName}"`)) {
      problems.push(`no input named ${inputName}`);
    }
  }
  if (props.media && !html.includes(`src="${escapeHtml(props.media.src)}"`)) {
    problems.push('the media src is missing');
  }
  return problems;
};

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
      const problems = contentProblems(props, html);
      if (problems.length) {
        throw new Error(problems.join('; '));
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
