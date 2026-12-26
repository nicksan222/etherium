import { fileURLToPath } from 'node:url';

import { defineConfig } from 'vite-plus';

const root = fileURLToPath(new URL('.', import.meta.url));

/** Installs the app on a disposable Twenty server; see `src/__tests__/server.ts`. */
export default defineConfig({
  root,
  resolve: { alias: { src: `${root}src` } },
  test: {
    dir: root,
    environment: 'node',
    include: ['src/**/*.integration-test.ts'],
    globalSetup: ['src/__tests__/global-setup.ts'],
    fileParallelism: false,
    testTimeout: 120_000,
    hookTimeout: 120_000
  }
});
