import react from '@vitejs/plugin-react';
import { globSync } from 'glob';
import { resolve } from 'node:path';
import { defaultClientConditions, defineConfig } from 'vite';
import dts from 'vite-plugin-dts';
import { libInjectCss } from 'vite-plugin-lib-inject-css';

const componentEntries = Object.fromEntries(
  globSync('src/components/*/src/index.ts').map((file) => {
    const [, , name] = file.split('/');
    return [`components/${name}/index`, resolve(__dirname, file)];
  }),
);

export default defineConfig({
  build: {
    copyPublicDir: false,
    lib: {
      entry: resolve(__dirname, 'src/index.ts'),
      formats: ['es'],
    },
    rollupOptions: {
      external: ['react', 'react-dom', 'react/jsx-runtime'],
      input: {
        index: resolve(__dirname, 'src/index.ts'),
        ...componentEntries,
      },
      output: {
        globals: {
          react: 'React',
          'react-dom': 'React-dom',
          'react/jsx-runtime': 'react/jsx-runtime',
        },
        entryFileNames: '[name].js',
        chunkFileNames: 'chunks/[name]-[hash].js',
        assetFileNames: 'assets/[name]-[hash][extname]',
      },
    },
  },
  plugins: [
    react(),
    // react-shiki imports the stylesheet of its own component, which ods-react does not render.
    // Shipped, its `@layer base` breaks the consumer builds that run Tailwind CSS v3.
    {
      enforce: 'pre',
      load: (id) => (/\/react-shiki\/dist\/[^/]+\.css$/.test(id) ? '' : null),
      name: 'drop-react-shiki-css',
    },
    libInjectCss(),
    dts({
      tsconfigPath: 'tsconfig.json',
    }),
  ],
  resolve: {
    // The bundle is shipped to both browsers and servers (SSR), so bundled dependencies
    // must not be resolved to their browser-only variant. E.g. the "browser" export of
    // decode-named-character-reference (used by Markdown) calls `document` at load time.
    conditions: defaultClientConditions.filter((condition) => condition !== 'browser'),
  },
});
