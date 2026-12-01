/**
 * Module loader hook that lets Node import the bundle: the stylesheets injected by
 * vite-plugin-lib-inject-css are loaded as empty modules, as a server bundler would do.
 *
 * Usage: call registerCssHook() before importing dist/index.js.
 */
import { register } from 'node:module';

const cssHook = `
export async function load(url, context, nextLoad) {
  if (url.endsWith('.css')) {
    return { format: 'module', shortCircuit: true, source: '' };
  }
  return nextLoad(url, context);
}`;

export function registerCssHook() {
  register(`data:text/javascript,${encodeURIComponent(cssHook)}`);
}
