#!/usr/bin/env node

// Ship the LLM documentation inside the published package so integrators can
// feed it to their AI tools locally (node_modules/@ovhcloud/ods-react/dist/llms)
// without fetching it from the web. The source of truth is the committed
// storybook assets, so this works regardless of whether the Storybook llms
// extraction ran in the same build. Links inside the files are relative, so
// they resolve correctly from this local location too.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const dirname = path.dirname(fileURLToPath(import.meta.url));
const SRC = path.join(dirname, '..', '..', 'docs', 'assets', 'llms');
const DEST = path.join(dirname, '..', 'dist', 'llms');

if (!fs.existsSync(SRC)) {
  console.warn(`ℹ️ No llms source found at ${SRC}. Skipping llms copy.`);
  process.exit(0);
}

fs.rmSync(DEST, { recursive: true, force: true });
fs.mkdirSync(DEST, { recursive: true });
// The website entries (@ovhcloud/ods-website) are not published: their llms
// files are served by the documentation only, and stay out of this package.
const isWebsiteFile = (name) => name.startsWith('website-');

fs.cpSync(SRC, DEST, {
  filter: (source) => !isWebsiteFile(path.basename(source)),
  recursive: true,
});

// The complete documentation embeds each website file under a heading: drop
// those sections from the copy, and fail if one cannot be found.
const fullPath = path.join(DEST, 'llms-full.txt');
if (fs.existsSync(fullPath)) {
  let full = fs.readFileSync(fullPath, 'utf8');
  for (const name of fs.readdirSync(SRC).filter(isWebsiteFile)) {
    // Only the body is embedded, without the front matter of the file.
    const content = fs.readFileSync(path.join(SRC, name), 'utf8').replace(/^---\n[\s\S]*?\n---\n/, '').trim();
    const end = full.indexOf(content);
    const start = end === -1 ? -1 : full.lastIndexOf('\n## ', end);
    if (start === -1) {
      console.error(`❌ ${name} is not embedded in llms-full.txt as expected. Aborting llms copy.`);
      process.exit(1);
    }
    full = `${full.slice(0, start).trimEnd()}\n${full.slice(end + content.length)}`;
  }
  fs.writeFileSync(fullPath, `${full.trimEnd()}\n`, 'utf8');
}

const count = fs.readdirSync(DEST).length;
console.log(`✅ Copied ${count} llms files into dist/llms`);
