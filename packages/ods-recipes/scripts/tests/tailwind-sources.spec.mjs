import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { describe, it } from 'node:test';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../../..');
const components = path.join(root, 'packages/ods-recipes/src/components');
const directories = fs.readdirSync(components)
  .map((name) => path.join(components, name, 'src/tailwind'))
  .concat(path.join(root, 'scripts/recipe-generator/templates/component-implementation/tailwind'))
  .filter((directory) => fs.existsSync(directory));

// The documentation gives these files to copy into an app, which already has its own Tailwind entry point.
describe('the Tailwind sources', () => {
  it('are found', () => {
    assert.ok(directories.length > 1);
  });

  for (const directory of directories) {
    it(`${path.relative(root, directory)} has no Tailwind entry point`, () => {
      const entries = fs.readdirSync(directory, { recursive: true })
        .filter((file) => /\.(css|scss)(\.hbs)?$/.test(file))
        .filter((file) => /@tailwind\s|@import\s+['"]tailwindcss/.test(fs.readFileSync(path.join(directory, file), 'utf8')));

      assert.deepEqual(entries, []);
    });
  }
});
