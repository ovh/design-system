import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: [
      // The specs read ods-react from its sources: the CI runs them right after the install, before any build.
      { find: /^@ovhcloud\/ods-react$/, replacement: fileURLToPath(new URL('../ods-react/src/index.ts', import.meta.url)) },
    ],
  },
  test: {
    environment: 'jsdom',
    include: ['src/**/*.spec.tsx'],
    setupFiles: ['./vitest.setup.ts'],
    // Dependencies of the ods-react sources that import their own stylesheet go through vite.
    server: {
      deps: {
        inline: [/react-shiki/],
      },
    },
    css: {
      modules: {
        classNameStrategy: 'non-scoped',
      },
    },
  },
});
