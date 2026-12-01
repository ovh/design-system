/**
 * Writes dist/ods-website.json: the metadata, README and sources of every website entry,
 * consumed through the `@ovhcloud/ods-website/json` export.
 *
 * Each folder under src/components/ or src/recipes/ must match one key of WEBSITE_ENTRIES
 * (the PascalCase of the folder name is the reactTag), and the other way round.
 *
 * Usage: node scripts/generate-website-json.mjs   (from packages/ods-website, after vite build)
 */
import { register } from 'node:module';
import { readFile, readdir, writeFile } from 'node:fs/promises';
import { dirname, extname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const PACKAGE_ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const KINDS = [
  { directory: 'components', kind: 'component' },
  { directory: 'recipes', kind: 'recipe' },
];
const README_FILE = 'README.md';
const SPEC_FILE = /\.spec\.tsx$/;
const VARIANTS_DIRECTORY = 'variants';
const CODE_EXTENSIONS = ['.ts', '.tsx'];
const ODS_IMPORT = /import\s+(?:type\s+)?\{([^}]*)\}\s+from\s+['"]@ovhcloud\/ods-react['"]/g;

async function readDirectory(directory) {
  try {
    const dirents = await readdir(directory, { withFileTypes: true });
    return dirents.sort((a, b) => a.name.localeCompare(b.name));
  } catch (error) {
    if (error.code === 'ENOENT') {
      return [];
    }
    throw error;
  }
}

async function readOptionalFile(file) {
  try {
    return await readFile(file, 'utf8');
  } catch (error) {
    if (error.code === 'ENOENT') {
      return '';
    }
    throw error;
  }
}

async function listFolders(directory) {
  return (await readDirectory(directory)).filter((dirent) => dirent.isDirectory()).map((dirent) => dirent.name);
}

async function readSourceFiles(folder) {
  const source = {};
  for (const dirent of await readDirectory(folder)) {
    if (dirent.isFile() && dirent.name !== README_FILE && !SPEC_FILE.test(dirent.name)) {
      source[dirent.name] = await readFile(join(folder, dirent.name), 'utf8');
    }
  }
  return source;
}

async function readVariantSources(folder) {
  const variantSource = {};
  const variantsFolder = join(folder, VARIANTS_DIRECTORY);
  for (const variant of await listFolders(variantsFolder)) {
    variantSource[variant] = await readSourceFiles(join(variantsFolder, variant));
  }
  return variantSource;
}

async function collectCodeFiles(directory) {
  const files = [];
  for (const dirent of await readDirectory(directory)) {
    const path = join(directory, dirent.name);
    if (dirent.isDirectory()) {
      files.push(...(await collectCodeFiles(path)));
    } else if (CODE_EXTENSIONS.includes(extname(dirent.name)) && !SPEC_FILE.test(dirent.name)) {
      files.push(path);
    }
  }
  return files;
}

async function readOdsComponents(folder) {
  const names = new Set();
  for (const file of await collectCodeFiles(folder)) {
    const content = await readFile(file, 'utf8');
    for (const match of content.matchAll(ODS_IMPORT)) {
      for (const specifier of match[1].split(',')) {
        const name = specifier.trim().replace(/^type\s+/, '').split(/\s+as\s+/)[0].trim();
        if (name) {
          names.add(name);
        }
      }
    }
  }
  return [...names];
}

async function buildEntryData(folder, metadata) {
  return {
    ...metadata,
    odsComponents: await readOdsComponents(folder),
    readme: await readOptionalFile(join(folder, README_FILE)),
    source: await readSourceFiles(folder),
    variantSource: await readVariantSources(folder),
  };
}

function toPascalCase(folderName) {
  return folderName
    .split('-')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join('');
}

export async function buildWebsiteJson(srcDir, entries) {
  const json = { component: {}, list: { components: [], recipes: [] }, recipe: {} };
  const matchedTags = new Set();

  for (const { directory, kind } of KINDS) {
    const names = await listFolders(join(srcDir, directory));
    for (const name of names) {
      const reactTag = toPascalCase(name);
      const entry = entries[reactTag];
      if (!entry) {
        throw new Error(`${directory}/${name} has no entry in WEBSITE_ENTRIES (expected the key "${reactTag}")`);
      }
      matchedTags.add(reactTag);
      json[kind][name] = await buildEntryData(join(srcDir, directory, name), entry.metadata);
    }
    json.list[directory] = names;
  }

  const orphans = Object.keys(entries).filter((reactTag) => !matchedTags.has(reactTag));
  if (orphans.length) {
    throw new Error(`WEBSITE_ENTRIES has no folder for: ${orphans.join(', ')}`);
  }

  return json;
}

// The bundle imports its stylesheet: Node cannot load CSS, so it is neutralized as a server bundler would do.
const cssHook = `
export async function load(url, context, nextLoad) {
  if (url.endsWith('.css')) {
    return { format: 'module', shortCircuit: true, source: '' };
  }
  return nextLoad(url, context);
}`;

async function main() {
  register(`data:text/javascript,${encodeURIComponent(cssHook)}`);
  const { WEBSITE_ENTRIES } = await import(pathToFileURL(join(PACKAGE_ROOT, 'dist/index.js')).href);
  const json = await buildWebsiteJson(join(PACKAGE_ROOT, 'src'), WEBSITE_ENTRIES);
  await writeFile(join(PACKAGE_ROOT, 'dist/ods-website.json'), JSON.stringify(json));
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  main().catch((error) => {
    console.error(`✗ ${error.message}`);
    process.exit(1);
  });
}
