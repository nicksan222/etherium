import { fileURLToPath } from 'node:url';

import { defineConfig } from 'vite-plus';

import tsconfig from './tsconfig.json' with { type: 'json' };

const root = fileURLToPath(new URL('.', import.meta.url));

/** The `paths` of the app's tsconfig, which also reach `packages/*`. Unit tests use them too. */
export const alias = Object.entries(tsconfig.compilerOptions.paths).map(
  ([name, [target = '']]) => ({
    find: new RegExp(`^${name.replace(/\*$/, '(.*)')}$`),
    replacement:
      fileURLToPath(new URL(target.replace(/\*$/, ''), import.meta.url)) +
      (name.endsWith('*') ? '$1' : '')
  })
);

/** Installs the app on a disposable Twenty server; see `src/__tests__/server.ts`. */
export default defineConfig({
  root,
  resolve: { alias },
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
