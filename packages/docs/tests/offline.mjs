// The suites that need neither the built site nor a browser, in seconds: CI runs them after the
// packages are built (doc-imports checks the files their exports point at).
// Usage: node tests/offline.mjs
const SUITES = ['snippets', 'identity-links', 'doc-imports', 'component-outline', 'recipe-variants'];

let failed = 0;
for (const name of SUITES) {
  console.log(`\n=== ${name}`);
  // A suite that throws counts as one failure, and the next ones still run.
  const results = await import(`./${name}.mjs`)
    .then(({ suite }) => suite())
    .catch((error) => [`KO  ${name} threw: ${error?.stack || error}`]);
  for (const line of results) {
    console.log(line);
  }
  failed += results.filter((l) => l.startsWith('KO')).length;
}
console.log(failed === 0 ? '\nAll green.' : `\n${failed} failure(s).`);
process.exit(failed ? 1 : 0);
