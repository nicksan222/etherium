import { fileURLToPath } from 'node:url';

import { defineConfig } from 'vite-plus';

import { fmt } from './tooling/oxc/fmt.ts';
import { lint } from './tooling/oxc/lint.ts';

export default defineConfig({
  root: fileURLToPath(new URL('.', import.meta.url)),
  fmt,
  lint,
  resolve: {
    alias: { src: fileURLToPath(new URL('apps/twenty/src', import.meta.url)) }
  },
  test: {
    environment: 'node',
    include: ['apps/**/*.test.ts', 'tooling/**/*.test.ts'],
    testTimeout: 30_000
  }
});
