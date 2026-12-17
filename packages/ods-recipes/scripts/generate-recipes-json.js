#! /usr/bin/env node

import fs from 'fs/promises';
import { existsSync, realpathSync } from 'node:fs';
import path from 'path';
import { fileURLToPath } from 'node:url';

const README_FILE = 'README.md';
const SOURCE = Object.freeze({
  cssModules: 'css-modules',
  tailwind: 'tailwind',
});
const SOURCES = Object.freeze(Object.values(SOURCE));
const VARIANTS_DIRECTORY = 'variants';
const DEFAULT_EXAMPLE = 'default';

async function getComponentData(src, module) {
  const data = {
    ...module.metadata,
    odsComponents: [],
    source: {},
  };

  const sourceDirectories = (await fs.readdir(src, { withFileTypes: true }))
    .filter((dirent) => dirent.isDirectory())
    .map((dirent) => dirent.name)
    .filter((dirName) => SOURCES.indexOf(dirName) > -1);

  if (sourceDirectories.length) {
    data.odsComponents = await getImportedOdsComponents(path.resolve(src, sourceDirectories[0]));
  }

  for (const sourceDirectory of sourceDirectories) {
    data.source[sourceDirectory] = await getComponentSources(path.resolve(src, sourceDirectory));
  }

  data.source[README_FILE] = await getComponentReadMe(path.resolve(src));

  const variantDirectories = await getVariantDirectories(src, module.metadata);
  checkExamples(module);

  if (variantDirectories.length) {
    data.variantSource = {};

    for (const variant of variantDirectories) {
      data.variantSource[variant.name] = await getComponentSources(variant.path);
      data.odsComponents = [...new Set(data.odsComponents.concat(await getImportedOdsComponents(variant.path)))];
    }
  }

  return Promise.resolve(data);
}

// A variant is declared in the metadata and implemented in "css-modules/variants/<name>".
// Both have to match, a difference is an error rather than a variant silently left out.
async function getVariantDirectories(src, metadata) {
  const variantsPath = path.resolve(src, SOURCE.cssModules, VARIANTS_DIRECTORY);
  const declared = (metadata.variants ?? []).map((variant) => variant.name);
  const duplicates = [...new Set(declared.filter((name, idx) => declared.indexOf(name) !== idx))];

  if (duplicates.length) {
    throw new Error(`Recipe "${metadata.name}" declares the variant ${duplicates.map((name) => `"${name}"`).join(', ')} more than once.`);
  }

  if (existsSync(path.resolve(src, SOURCE.tailwind, VARIANTS_DIRECTORY))) {
    throw new Error(`Recipe "${metadata.name}" has a folder "${SOURCE.tailwind}/${VARIANTS_DIRECTORY}": variants are CSS Modules only, put them in "${SOURCE.cssModules}/${VARIANTS_DIRECTORY}/<name>".`);
  }

  const found = existsSync(variantsPath)
    ? (await fs.readdir(variantsPath, { withFileTypes: true }))
      .filter((dirent) => dirent.isDirectory())
      .map((dirent) => dirent.name)
    : [];

  const missing = declared.filter((name) => found.indexOf(name) < 0);
  const extra = found.filter((name) => declared.indexOf(name) < 0);

  if (missing.length) {
    throw new Error(`Recipe "${metadata.name}" declares the variant ${missing.map((name) => `"${name}"`).join(', ')} but has no folder ${missing.map((name) => `"${SOURCE.cssModules}/${VARIANTS_DIRECTORY}/${name}"`).join(', ')}.`);
  }

  if (extra.length) {
    throw new Error(`Recipe "${metadata.name}" has a variant folder ${extra.map((name) => `"${name}"`).join(', ')} that is not declared in the "variants" of its metadata.`);
  }

  return declared.map((name) => ({ name, path: path.resolve(variantsPath, name) }));
}

// Each example renders a declared variant, or the recipe itself under "default".
function checkExamples(module) {
  // One entry per variant, or a single default one for a recipe without variants.
  const variants = (module.metadata.variants ?? []).map((variant) => variant.name);
  const allowed = variants.length ? variants : [DEFAULT_EXAMPLE];
  const unknown = Object.keys(module.examples ?? {}).filter((key) => allowed.indexOf(key) < 0);

  if (unknown.length) {
    throw new Error(`Recipe "${module.metadata.name}" has the examples ${unknown.map((key) => `"${key}"`).join(', ')}, which are neither a declared variant nor "${DEFAULT_EXAMPLE}" for a recipe without variants.`);
  }

  const missing = module.examples ? allowed.filter((key) => !(key in module.examples)) : [];

  if (missing.length) {
    throw new Error(`Recipe "${module.metadata.name}" has examples but none for ${missing.map((key) => `"${key}"`).join(', ')}: give one per declared variant, or "${DEFAULT_EXAMPLE}" for a recipe without variants.`);
  }
}

async function getComponentReadMe(src) {
  try {
    await fs.access(path.resolve(src, README_FILE));
  } catch(error) {
    console.warn(`Unable to find a ${README_FILE} file in "${src}". Thus unable to fill the documentation source.`);
    return '';
  }

  return fs.readFile(path.resolve(src, README_FILE), 'utf8');
}

async function getComponentSources(src) {
  const source = {};

  const files = (await fs.readdir(src, { withFileTypes: true }))
    .filter((dirent) => dirent.isFile());

  for (const file of files) {
    source[file.name] = await fs.readFile(path.resolve(file.parentPath, file.name), 'utf8');
  }

  return source;
}

async function getImportedOdsComponents(src) {
  const files = (await fs.readdir(src, { withFileTypes: true }))
    .filter((dirent) => dirent.isFile())
    .filter((dirent) => ['.ts', '.tsx'].indexOf(path.extname(dirent.name).toLowerCase()) > -1);

  let odsImports = [];

  for (const file of files) {
    const fileContent = await fs.readFile(path.resolve(file.parentPath, file.name), 'utf8');

    // A file may import from ODS in several statements, each on one or several lines.
    const oneliner = fileContent.split(/\r?\n/).join(' ');

    for (const match of oneliner.matchAll(/import\s+\{([^}]*)}\s+from\s+'@ovhcloud\/ods-react'/g)) {
      // "Button as OdsButton" uses Button; "type ButtonProp" is no component.
      odsImports = odsImports.concat(match[1].split(',')
        .map((specifier) => specifier.trim())
        .filter((specifier) => specifier && !/^type\s/.test(specifier))
        .map((specifier) => specifier.split(/\s+as\s+/)[0]));
    }
  }

  return [...new Set(odsImports)];
}

async function listComponents(src) {
  return (await fs.readdir(src, { withFileTypes: true }))
    .filter((dirent) => dirent.isDirectory() && existsSync(path.resolve(src, dirent.name, 'package.json')))
    .map((dirent) => dirent.name);
}

function toPascalCase(text) {
  return text.replace(/(^\w|-\w)/g, (t) => t.replace(/-/, "").toUpperCase());
}

async function writeOutput(content, outputFile) {
  try {
    await fs.writeFile(outputFile, JSON.stringify(content), 'utf8');
  } catch(error) {
    console.error('Something went wrong while writing the versions file', error);
  }
}

async function main() {
  try {
    await fs.access(path.resolve(process.cwd(), 'dist'));
  } catch(error) {
    console.error(`${path.resolve(process.cwd(), 'dist')} does not exists, please run "pnpm build:prod" command.`);
    return;
  }

  try {
    await fs.access(path.resolve(process.cwd(), 'scripts', 'dist'));
  } catch(error) {
    console.error(`${path.resolve(process.cwd(), 'scripts', 'dist')} does not exists, please run "pnpm build:scripts" command.`);
    return;
  }

  const recipeModule = await import(`./dist/ods-recipes.js`);
  const componentsPath = path.resolve(process.cwd(), 'src', 'components');
  const finalData = {
    component: {},
    list: {
      components: [],
    },
  };
  let componentNames = [];

  try {
    componentNames = await listComponents(componentsPath);
    finalData.list.components = componentNames;
  } catch(error) {
    console.error('Error while trying to list all components.');
    console.error(error);
    process.exitCode = 1;
    return;
  }

  try {
    const componentsData = await Promise.all(componentNames.map((name) => {
      const module = recipeModule[toPascalCase(name)];
      return getComponentData(path.resolve(componentsPath, name, 'src'), module)
    }));

    finalData.component = componentNames.reduce((obj, name, idx) => {
      obj[name] = componentsData[idx];
      return obj;
    }, {});
  } catch(error) {
    console.error('Error while trying to fetch components data.');
    console.error(error);
    process.exitCode = 1;
    return;
  }

  try {
    return writeOutput(finalData, path.resolve(process.cwd(), 'dist', 'ods-recipes.json'));
  } catch(error) {
    console.error('Error while writing output file.');
    console.error(error);
    process.exitCode = 1;
  }
}

// Only generate when run as a script, so that the tests can import the functions.
// The real path of both, as Node resolves the symlinks of the module URL but not of argv. A runner may
// pass an argv[1] that is not a file: importing the module must not fail then.
if (process.argv[1] && existsSync(process.argv[1]) && realpathSync(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main();
}

export { getComponentData };
