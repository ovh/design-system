import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { describe, it } from 'node:test';
import { fileURLToPath } from 'node:url';
import { getComponentData } from '../generate-recipes-json.js';

const fixtures = path.join(path.dirname(fileURLToPath(import.meta.url)), 'fixtures');
const fixture = (name) => path.join(fixtures, name);
const read = (...parts) => fs.readFileSync(path.join(fixtures, ...parts), 'utf8');
const metadata = (name, variants, examples) => ({
  ...(examples ? { examples } : {}),
  metadata: {
    name,
    reactTag: 'Fixture',
    tags: ['form'],
    ...(variants ? { variants: variants.map((variant) => ({ description: `Variant ${variant}`, name: variant })) } : {}),
  },
});

describe('getComponentData', () => {
  it('keeps the current shape for a recipe without variants', async () => {
    const data = await getComponentData(fixture('plain'), metadata('plain'));

    assert.deepEqual(data, {
      name: 'plain',
      odsComponents: ['Button'],
      reactTag: 'Fixture',
      source: {
        'README.md': read('plain', 'README.md'),
        'css-modules': {
          'index.module.scss': read('plain', 'css-modules', 'index.module.scss'),
          'index.tsx': read('plain', 'css-modules', 'index.tsx'),
        },
      },
      tags: ['form'],
    });
    assert.equal('variants' in data, false);
    assert.equal('variantSource' in data, false);
  });

  it('keys the files of each variant folder by variant name', async () => {
    const data = await getComponentData(fixture('with-variants'), metadata('with-variants', ['a', 'b']));

    assert.deepEqual(data.variants, [
      { description: 'Variant a', name: 'a' },
      { description: 'Variant b', name: 'b' },
    ]);
    assert.deepEqual(data.variantSource, {
      a: { 'A.tsx': read('with-variants', 'css-modules', 'variants', 'a', 'A.tsx') },
      b: {
        'B.tsx': read('with-variants', 'css-modules', 'variants', 'b', 'B.tsx'),
        'b.module.scss': read('with-variants', 'css-modules', 'variants', 'b', 'b.module.scss'),
      },
    });
  });

  it('leaves only the root files in the css-modules source of a recipe with variants', async () => {
    const data = await getComponentData(fixture('with-variants'), metadata('with-variants', ['a', 'b']));

    assert.deepEqual(Object.keys(data.source['css-modules']), ['index.tsx']);
  });

  it('collects the ODS components imported by the variant files', async () => {
    const data = await getComponentData(fixture('with-variants'), metadata('with-variants', ['a', 'b']));

    assert.deepEqual(data.odsComponents, ['Button', 'Link', 'Text']);
  });

  it('collects the ODS components of every import statement of a file', async () => {
    const data = await getComponentData(fixture('two-imports'), metadata('two-imports'));

    assert.deepEqual(data.odsComponents, ['Button', 'Link', 'Text']);
  });

  it('collects the ODS components of an import statement whose from starts a line', async () => {
    const data = await getComponentData(fixture('from-on-next-line'), metadata('from-on-next-line'));

    assert.deepEqual(data.odsComponents, ['Button', 'Text']);
  });

  it('records the exported name of an aliased import and leaves out the type-only ones', async () => {
    const data = await getComponentData(fixture('aliased-imports'), metadata('aliased-imports'));

    assert.deepEqual(data.odsComponents, ['Button', 'Text']);
  });

  it('rejects a declared variant that has no folder, naming the recipe and the variant', async () => {
    await assert.rejects(
      getComponentData(fixture('missing-folder'), metadata('missing-folder', ['a', 'b'])),
      (error) => {
        assert.match(error.message, /"missing-folder"/);
        assert.match(error.message, /"b"/);
        assert.match(error.message, /no folder "css-modules\/variants\/b"/);
        return true;
      },
    );
  });

  it('rejects a variant folder that the metadata does not declare, naming the recipe and the variant', async () => {
    await assert.rejects(
      getComponentData(fixture('extra-folder'), metadata('extra-folder')),
      (error) => {
        assert.match(error.message, /"extra-folder"/);
        assert.match(error.message, /"a"/);
        assert.match(error.message, /not declared/);
        return true;
      },
    );
  });

  it('rejects a variant declared twice, naming the recipe and the variant', async () => {
    await assert.rejects(
      getComponentData(fixture('duplicate-variant'), metadata('duplicate-variant', ['a', 'a'])),
      (error) => {
        assert.match(error.message, /"duplicate-variant"/);
        assert.match(error.message, /"a"/);
        assert.match(error.message, /more than once/);
        return true;
      },
    );
  });

  it('rejects a variant folder in the tailwind source, since the variants are CSS Modules only', async () => {
    await assert.rejects(
      getComponentData(fixture('tailwind-variants'), metadata('tailwind-variants', ['a'])),
      (error) => {
        assert.match(error.message, /"tailwind-variants"/);
        assert.match(error.message, /"tailwind\/variants"/);
        assert.match(error.message, /CSS Modules only/);
        return true;
      },
    );
  });

  it('accepts the examples keyed by a declared variant or by default', async () => {
    await getComponentData(fixture('with-variants'), metadata('with-variants', ['a', 'b'], { a: {}, b: {} }));
    await getComponentData(fixture('plain'), metadata('plain', undefined, { default: {} }));
  });

  it('rejects examples that leave out a declared variant, or default on a recipe without variants', async () => {
    await assert.rejects(
      getComponentData(fixture('with-variants'), metadata('with-variants', ['a', 'b'], { a: {} })),
      (error) => {
        assert.match(error.message, /"with-variants"/);
        assert.match(error.message, /"b"/);
        assert.match(error.message, /examples/);
        return true;
      },
    );
    await assert.rejects(
      getComponentData(fixture('plain'), metadata('plain', undefined, {})),
      /"plain".*"default"/,
    );
  });

  it('rejects an example keyed by neither a declared variant nor default, naming the recipe and the key', async () => {
    await assert.rejects(
      getComponentData(fixture('with-variants'), metadata('with-variants', ['a', 'b'], { a: {}, c: {} })),
      (error) => {
        assert.match(error.message, /"with-variants"/);
        assert.match(error.message, /"c"/);
        assert.match(error.message, /examples/);
        return true;
      },
    );
    await assert.rejects(
      getComponentData(fixture('plain'), metadata('plain', undefined, { a: {} })),
      /"plain".*"a"/,
    );
  });

  it('rejects a default example on a recipe that declares variants', async () => {
    await assert.rejects(
      getComponentData(fixture('with-variants'), metadata('with-variants', ['a', 'b'], { a: {}, default: {} })),
      /"with-variants".*"default"/,
    );
  });
});

describe('the script guard', () => {
  it('lets the module be imported when argv[1] is not a file', () => {
    const script = fileURLToPath(new URL('../generate-recipes-json.js', import.meta.url));
    const output = execFileSync(process.execPath, ['--input-type=module', '-e', `await import(${JSON.stringify(script)}); console.log('imported');`, '/no/such/runner.js'], { encoding: 'utf8' });

    assert.equal(output.trim(), 'imported');
  });
});
