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
    json = await buildWebsiteJson(srcDir, { Sample: { metadata } });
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
      await assert.rejects(buildWebsiteJson(srcDir, { Ghost: { metadata } }), /Ghost/);
    } finally {
      rmSync(srcDir, { force: true, recursive: true });
    }
  });
});
