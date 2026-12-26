/**
 * ╭──────────────────────────────────────────────────────────────────────────────────────────╮
 * │ @file Keep assertions on the test runner and test runners out of production code.        │
 * │                                                                                          │
 * │ Prevents:                                                                                │
 * │ Two assertion styles with different failure reports, and test libraries in what ships.   │
 * │ `node:assert` is rejected in any file. Test runners are loaded only by test files,       │
 * │ `src/__tests__` and `tooling/oxc/plugin/test`; importing only their types is fine.       │
 * │                                                                                          │
 * │ Allowed:                                                                                 │
 * │   // apps/twenty/src/domain/money.test.ts                                                │
 * │   import { expect, test } from 'vite-plus/test';                                         │
 * │                                                                                          │
 * │ Rejected:                                                                                │
 * │   import assert from 'node:assert/strict';                                               │
 * │                                                                                          │
 * │   // apps/twenty/src/domain/money.ts                                                     │
 * │   import { expect } from 'vite-plus/test';                                               │
 * ╰──────────────────────────────────────────────────────────────────────────────────────────╯
 */

import { defineRule } from 'vite-plus/lint/plugins';

import { moduleEdges } from '../module-edges.ts';
import { testFile, toolingSource } from '../paths.ts';
import { testRunner } from '../test-runners.ts';

export default defineRule({
  meta: { type: 'problem' },
  create(context) {
    const { filename } = context;

    const mayRunTests =
      testFile(filename) || toolingSource(filename)?.startsWith('oxc/plugin/test/') === true;

    return moduleEdges(context, ({ node, source = '', typeOnly }) => {
      if (/^(?:node:)?assert(?:\/strict)?$/.test(source))
        context.report({
          node,
          message: "Use expect from 'vite-plus/test' in tests; throw an error in other code."
        });
      else if (!mayRunTests && !typeOnly && testRunner(source))
        context.report({
          node,
          message:
            'Move this code to a *.test.ts file or to src/__tests__: only tests load a test runner.'
        });
    });
  }
});
