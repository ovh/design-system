import { readFileSync, statSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { type Plugin } from 'vite';

const here = dirname(fileURLToPath(import.meta.url));

/* Files the guides offer to download, served at a fixed path of the deploy root (where
   <DownloadLink> points): published path → source in the workspace. A fixed path, not a hashed
   asset, so that the llms output and a curl can name it too. */
const DOWNLOADS: Record<string, { source: string, type: string }> = {
  'tailwind/ods-tailwind.theme.css': {
    source: resolve(here, '../tailwind/theme.css'),
    type: 'text/css; charset=utf-8',
  },
  'tailwind/ods-tailwind.preset.cjs': {
    source: resolve(here, '../tailwind/ods-tailwind.preset.cjs'),
    type: 'text/javascript; charset=utf-8',
  },
};

/* The size in bytes of each file, for the size <DownloadLink> states: the app reads this list
   rather than one of its own. */
const SIZES_ID = 'virtual:ods-downloads';
const RESOLVED_SIZES_ID = `\0${SIZES_ID}`;

function downloads(): Plugin {
  return {
    name: 'ods-docs:downloads',
    resolveId(id) {
      return id === SIZES_ID ? RESOLVED_SIZES_ID : undefined;
    },
    load(id) {
      if (id !== RESOLVED_SIZES_ID) {
        return undefined;
      }
      const sizes: Record<string, number> = {};
      for (const [file, { source }] of Object.entries(DOWNLOADS)) {
        this.addWatchFile(source);
        sizes[file] = statSync(source).size;
      }
      return `export default ${JSON.stringify(sizes)};`;
    },
    configureServer(server) {
      // Read on each request, so that a file regenerated while the server runs is served as it is now.
      server.middlewares.use((req, res, next) => {
        const file = (req.url ?? '').split('?')[0].slice(1);
        if (!Object.hasOwn(DOWNLOADS, file)) {
          next();
          return;
        }
        readFile(DOWNLOADS[file].source, 'utf8').then((text) => {
          res.setHeader('Content-Type', DOWNLOADS[file].type);
          res.end(text);
        }, next);
      });
    },
    generateBundle() {
      for (const [fileName, { source }] of Object.entries(DOWNLOADS)) {
        this.emitFile({ fileName, source: readFileSync(source, 'utf8'), type: 'asset' });
      }
    },
  };
}

export { downloads };
