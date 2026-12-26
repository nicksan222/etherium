import { expect, test } from 'vite-plus/test';

import { lintRule } from '../test/lint-rule.ts';

const assertion = "Use expect from 'vite-plus/test' in tests; throw an error in other code.";

const runner =
  'Move this code to a *.test.ts file or to src/__tests__: only tests load a test runner.';

test('rejects node:assert in every file and through every kind of edge', async () => {
  expect(
    await lintRule('assertion-boundary', {
      'apps/twenty/src/domain/bare.ts': "import assert from 'assert';",
      'apps/twenty/src/domain/dynamic.ts': "export const load = () => import('assert/strict');",
      'apps/twenty/src/domain/reexport.ts': "export * from 'node:assert/strict';",
      'apps/twenty/src/domain/require.ts': "export const assert = require('node:assert');",
      'apps/twenty/src/domain/money.test.ts': "import { strict } from 'node:assert';",
      'apps/twenty/src/__tests__/server.ts': "import type { AssertPredicate } from 'node:assert';"
    })
  ).toEqual([
    `apps/twenty/src/__tests__/server.ts: ${assertion}`,
    `apps/twenty/src/domain/bare.ts: ${assertion}`,
    `apps/twenty/src/domain/dynamic.ts: ${assertion}`,
    `apps/twenty/src/domain/money.test.ts: ${assertion}`,
    `apps/twenty/src/domain/reexport.ts: ${assertion}`,
    `apps/twenty/src/domain/require.ts: ${assertion}`
  ]);
});

test('rejects every test runner outside the tests', async () => {
  const files = Object.fromEntries(
    [
      'vitest',
      'vitest/node',
      'vite-plus/test',
      'bun:test',
      '@playwright/test',
      'node:test',
      'jest',
      '@jest/globals'
    ].map((source, index) => [
      `apps/twenty/src/domain/runner-${index}.ts`,
      `import * as runner from '${source}';`
    ])
  );

  expect(
    await lintRule('assertion-boundary', {
      ...files,
      'apps/landing/src/i18n/italian.ts': "export { expect } from 'vitest';",
      'packages/money/src/money.ts': "import { type Mock, vi } from 'vitest';",
      'tooling/architecture/check.ts': "import { expect } from 'vite-plus/test';"
    })
  ).toEqual(
    [
      'apps/landing/src/i18n/italian.ts',
      ...Object.keys(files),
      'packages/money/src/money.ts',
      'tooling/architecture/check.ts'
    ].map((path) => `${path}: ${runner}`)
  );
});

test('allows runners in tests and their support, types anywhere and similar names', async () => {
  const load = "import { expect } from 'vite-plus/test';";

  expect(
    await lintRule('assertion-boundary', {
      'apps/twenty/src/domain/money.test.ts': load,
      'apps/twenty/src/domain/schema.integration-test.ts': load,
      'apps/twenty/src/__tests__/global-setup.ts': load,
      'tooling/oxc/plugin/test/lint-rule.ts': load,
      'apps/twenty/src/domain/types.ts': "import type { Mock } from 'vitest';",
      'apps/twenty/src/domain/inline-types.ts': "import { type Mock } from 'vitest';",
      'apps/twenty/src/domain/text.ts': `export const fixture = "import 'node:assert'";`,
      'apps/twenty/src/domain/local.ts': "import { assert } from './assert.ts';",
      'apps/twenty/src/domain/shadowed.ts':
        "export const read = (require: (path: string) => string) => require('assert');",
      'apps/twenty/src/domain/dynamic.ts': 'export const load = (path: string) => import(path);',
      'vite.config.ts': "import { defineConfig } from 'vitest/config';"
    })
  ).toEqual([]);
});
