import { fileURLToPath } from 'node:url';

import { defineConfig } from 'vite-plus';

import { alias } from './apps/twenty/vite.integration.config.ts';
import { fmt } from './tooling/oxc/fmt.ts';
import { lint } from './tooling/oxc/lint.ts';

export default defineConfig({
  root: fileURLToPath(new URL('.', import.meta.url)),
  fmt,
  lint,
  resolve: { alias },
  test: {
    environment: 'node',
    include: ['{apps,packages,tooling}/**/*.test.{ts,tsx}'],
    testTimeout: 30_000,
    coverage: {
      provider: 'v8',
      // Listed so a file no test imports still counts. The tooling has no threshold of its own:
      // Fallow reads its coverage to score complexity.
      include: [
        'apps/twenty/src/{domain,commands,repositories}/**/*.ts',
        'tooling/{architecture,scripts}/**/*.ts'
      ],
      exclude: ['**/*.{test,integration-test}.ts'],
      reporter: ['text', 'json', 'lcov'],
      thresholds: {
        'apps/twenty/src/{domain,commands,repositories}/**/*.ts': {
          lines: 90,
          functions: 90,
          statements: 90,
          branches: 85
        },
        'apps/twenty/src/domain/**/*.ts': {
          perFile: true,
          lines: 100,
          functions: 100,
          statements: 100,
          branches: 95
        }
      }
    }
  }
});
