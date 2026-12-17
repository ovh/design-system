import assert from 'node:assert/strict';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { after, before, describe, it } from 'node:test';

import { buildWebsiteJson } from '../generate-website-json.mjs';

function writeFixtureFile(root, relativePath, content) {
  mkdirSync(dirname(join(root, relativePath)), { recursive: true });
  writeFileSync(join(root, relativePath), content);
}

const metadata = {
  kind: 'recipe',
  name: 'Sample',
  reactTag: 'Sample',
  tags: ['form'],
  variants: [{ description: 'First variant', name: 'one', sourceIds: [] }],
};

describe('buildWebsiteJson', () => {
  let srcDir;
  let json;

  before(async () => {
    srcDir = mkdtempSync(join(tmpdir(), 'ods-website-json-'));
    writeFixtureFile(srcDir, 'recipes/sample/index.ts', 'export {};\n');
    writeFixtureFile(srcDir, 'recipes/sample/README.md', '# Sample\n');
    writeFixtureFile(srcDir, 'recipes/sample/Sample.tsx', "import { Text, Badge } from '@ovhcloud/ods-react';\n");
    writeFixtureFile(srcDir, 'recipes/sample/Sample.spec.tsx', "import { Button } from '@ovhcloud/ods-react';\n");
    writeFixtureFile(srcDir, 'recipes/sample/variants/one/One.tsx', 'export {};\n');
    json = await buildWebsiteJson(srcDir, { Sample: { examples: { one: {} }, metadata } });
  });

  after(() => {
    rmSync(srcDir, { force: true, recursive: true });
  });

  it('lists the recipe folder', () => {
    assert.deepEqual(json.list, { components: [], recipes: ['sample'] });
  });

  it('collects the ODS components imported by the entry, without the spec file', () => {
    assert.deepEqual(json.recipe.sample.odsComponents, ['Text', 'Badge']);
  });

  it('reads the README', () => {
    assert.equal(json.recipe.sample.readme, '# Sample\n');
  });

  it('keeps the entry root files, without the spec file and the README', () => {
    assert.deepEqual(Object.keys(json.recipe.sample.source).sort(), ['Sample.tsx', 'index.ts']);
  });

  it('keys the variant sources by variant folder', () => {
    assert.deepEqual(Object.keys(json.recipe.sample.variantSource), ['one']);
  });

  it('spreads the metadata of the entry', () => {
    assert.equal(json.recipe.sample.name, 'Sample');
  });
});

describe('buildWebsiteJson with mismatched folders', () => {
  it('names a folder that has no entry', async () => {
    const srcDir = mkdtempSync(join(tmpdir(), 'ods-website-json-'));
    try {
      writeFixtureFile(srcDir, 'components/orphan/index.ts', 'export {};\n');
      await assert.rejects(buildWebsiteJson(srcDir, {}), /components\/orphan/);
    } finally {
      rmSync(srcDir, { force: true, recursive: true });
    }
  });

  it('names an entry that has no folder', async () => {
    const srcDir = mkdtempSync(join(tmpdir(), 'ods-website-json-'));
    try {
      await assert.rejects(buildWebsiteJson(srcDir, { Ghost: { examples: { one: {} }, metadata } }), /Ghost/);
    } finally {
      rmSync(srcDir, { force: true, recursive: true });
    }
  });
});

describe('buildWebsiteJson with an entry that does not match what the docs read', () => {
  let srcDir;

  before(() => {
    srcDir = mkdtempSync(join(tmpdir(), 'ods-website-json-'));
    writeFixtureFile(srcDir, 'recipes/sample/index.ts', 'export {};\n');
    writeFixtureFile(srcDir, 'recipes/sample/variants/one/One.tsx', 'export {};\n');
    writeFixtureFile(srcDir, 'components/plain-block/index.ts', 'export {};\n');
  });

  after(() => {
    rmSync(srcDir, { force: true, recursive: true });
  });

  const block = { examples: { default: {} }, metadata: { ...metadata, kind: 'component', reactTag: 'PlainBlock', variants: [] } };

  it('names a metadata reactTag that is not the key of the entry', async () => {
    await assert.rejects(
      buildWebsiteJson(srcDir, { PlainBlock: block, Sample: { examples: { one: {} }, metadata: { ...metadata, reactTag: 'Sampel' } } }),
      /recipes\/sample: metadata\.reactTag is "Sampel", expected "Sample"/,
    );
  });

  it('names a variant folder that is not a variant of the metadata', async () => {
    const variants = [{ description: 'Other variant', name: 'two', sourceIds: [] }];
    await assert.rejects(
      buildWebsiteJson(srcDir, { PlainBlock: block, Sample: { examples: { two: {} }, metadata: { ...metadata, variants } } }),
      /recipes\/sample: the variant folders \("one"\) are not the variants of the metadata \("two"\)/,
    );
  });

  it('names a variant that has no example', async () => {
    await assert.rejects(
      buildWebsiteJson(srcDir, { PlainBlock: block, Sample: { examples: { uno: {} }, metadata } }),
      /recipes\/sample: the examples \("uno"\) are not one per variant \("one"\)/,
    );
  });

  it('asks an entry without variants for one default example', async () => {
    await assert.rejects(
      buildWebsiteJson(srcDir, { PlainBlock: { ...block, examples: { main: {} } }, Sample: { examples: { one: {} }, metadata } }),
      /components\/plain-block: the examples \("main"\) are not one per variant \("default"\)/,
    );
  });

  it('accepts the entries once they match', async () => {
    const json = await buildWebsiteJson(srcDir, { PlainBlock: block, Sample: { examples: { one: {} }, metadata } });
    assert.deepEqual(json.list, { components: ['plain-block'], recipes: ['sample'] });
  });
});
