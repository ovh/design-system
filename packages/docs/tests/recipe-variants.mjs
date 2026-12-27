import { copyFileSync, mkdirSync, mkdtempSync, readFileSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { runnerImport } from 'vite';
import { getComponentData } from '../../ods-recipes/scripts/generate-recipes-json.js';

const docs = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const fixture = (name, variants) => getComponentData(resolve(docs, '../ods-recipes/scripts/tests/fixtures', name), {
  metadata: { name, reactTag: 'Fixture', tags: ['form'], variants },
});

// Run the real emitter against a private recipes build, leaving dist and the
// committed llms snapshot alone even when the test fails.
async function suite() {
  const root = mkdtempSync(resolve(tmpdir(), 'ods-recipe-docs-'));
  const dir = resolve(root, 'packages/docs');
  const build = resolve(root, 'packages/ods-recipes/dist');
  const out = resolve(root, 'llms');
  try {
    mkdirSync(dir, { recursive: true });
    mkdirSync(build, { recursive: true });
    copyFileSync(resolve(docs, '../../lerna.json'), resolve(root, 'lerna.json'));
    copyFileSync(resolve(docs, 'vite-plugin-llms.ts'), resolve(dir, 'vite-plugin-llms.ts'));
    for (const path of ['src', 'stories', 'node_modules', '../ods-react', '../ods-website', '../themes']) {
      symlinkSync(resolve(docs, path), resolve(dir, path), 'junction');
    }
    const component = {
      plain: await fixture('plain'),
      'with-variants': await fixture('with-variants', [
        { name: 'b', description: 'Button with text' },
        { name: 'a', description: 'Link to details' },
      ]),
    };
    writeFileSync(resolve(build, 'ods-recipes.json'), JSON.stringify({ component }));
    const { module } = await runnerImport(resolve(dir, 'vite-plugin-llms.ts'), { configFile: false, root: dir });
    module.generate(out, false);
    const page = readFileSync(resolve(out, 'recipes-components.txt'), 'utf8');
    const [plain, withVariants] = page.split('## with-variants\n');
    const ordered = withVariants?.includes('Variants:\n- b: Button with text\n- a: Link to details');
    return [
      `${plain.endsWith('## plain\n\nTags: form\n\nODS components used: Button\n\n') ? 'OK' : 'KO'}  recipe without variants is unchanged`,
      `${ordered ? 'OK' : 'KO'}  recipes page lists variant names and descriptions in declaration order`,
    ];
  } finally {
    rmSync(root, { force: true, recursive: true });
  }
}

export { suite };
