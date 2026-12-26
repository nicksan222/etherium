import { expect, test } from 'vite-plus/test';

import { lintRule } from '../test/lint-rule.ts';

const message =
  'Assert the condition with expect, or with expect.assert to narrow its type: ' +
  'a guard hides from the report what the test needed.';

/** Lints snippets as test files that import the runner and returns the names of the rejected. */
async function rejectedGuards(snippets: Record<string, string>): Promise<string[]> {
  const files = Object.entries(snippets).map(([name, source]) => [
    `apps/twenty/src/domain/${name}.test.ts`,
    `import * as runner from 'vite-plus/test'; import { describe, it, test } from 'vitest';\n${source}`
  ]);

  return (await lintRule('test-guard-assertions', Object.fromEntries(files))).map((finding) =>
    finding
      .replace(/^apps\/twenty\/src\/domain\/(.+)\.test\.ts: /, '$1: ')
      .replace(message, 'guard')
  );
}

test('rejects guards that return or throw a plain Error in a test callback', async () => {
  expect(
    await rejectedGuards({
      block: "test('a', () => { if (!value) { return; } });",
      call: "test('a', () => { if (!value) throw Error('missing'); });",
      global: "test('a', () => { if (!value) throw new globalThis.Error('missing'); });",
      loop: "test('a', () => { for (const value of values) if (!value) return; });",
      return: "it('a', async () => { if (!value) return; });",
      throw: "test('a', function () { if (!value) { throw new Error('missing'); } });",
      twice: "test('a', () => { if (!a) return; if (!b) return; });"
    })
  ).toEqual([
    'block: guard',
    'call: guard',
    'global: guard',
    'loop: guard',
    'return: guard',
    'throw: guard',
    'twice: guard',
    'twice: guard'
  ]);
});

test('finds the test through modifiers, describe, aliases and namespaces', async () => {
  const guard = '() => { if (!value) return; }';
  const snippets = {
    alias: `const check = test; check('a', ${guard});`,
    describe: `describe('group', () => { describe('inner', () => { it('a', ${guard}); }); });`,
    destructured: `const { test: check } = runner; check('a', ${guard});`,
    each: `test.each([1])('a', ${guard});`,
    extended: `const own = test.extend({}); own.only('a', ${guard});`,
    for: `it.for([1])('a', ${guard});`,
    namespace: `runner.test('a', ${guard});`,
    only: `test.only('a', ${guard});`,
    options: `test('a', { timeout: 1 }, ${guard});`,
    skipped: `test.skipIf(value)('a', ${guard});`,
    table: `test.concurrent.each\`a\${1}\`('a', ${guard});`
  };

  expect(await rejectedGuards(snippets)).toEqual(
    Object.keys(snippets).map((name) => `${name}: guard`)
  );
});

test('keeps deliberate failures, helpers, other callbacks and full branches', async () => {
  expect(
    await rejectedGuards({
      alternate: "test('a', () => { if (!value) return; else record(); });",
      branch: "test('a', () => { if (value) { record(); throw new Error('injected'); } });",
      callback: "test('a', () => { run(() => { if (!value) throw new Error('rollback'); }); });",
      cycle: "const a = b(), b = a(); a('a', () => { if (!value) return; });",
      describe: "describe('a', () => { if (!value) return; });",
      done: "test('a', () => { return; });",
      fixture: "test.extend('db', () => { if (!value) throw new Error('no database'); });",
      helper: "test('a', () => { function read() { if (!value) return; } read(); });",
      hook: 'test.beforeEach(() => { if (!value) return; });',
      imported: "import { test as own } from './own.ts'; own('a', () => { if (!value) return; });",
      ownError:
        "import { Error } from './own.ts'; test('a', () => { if (!value) throw new Error(); });",
      parameter: "function run(test) { test('a', () => { if (!value) return; }); }",
      shadowed: "test('a', () => { class Error {} if (!value) throw new Error(); });",
      subclass: "test('a', () => { if (!value) throw new TypeError('missing'); });",
      value: "test('a', () => { if (!value) return other; });"
    })
  ).toEqual([]);
});

test('covers integration tests and leaves production code alone', async () => {
  const source = "import { test } from 'vite-plus/test'; test('a', () => { if (!value) return; });";

  expect(
    await lintRule('test-guard-assertions', {
      'apps/twenty/src/__tests__/schema.integration-test.ts': source,
      'apps/twenty/src/domain/run.ts': source
    })
  ).toEqual([`apps/twenty/src/__tests__/schema.integration-test.ts: ${message}`]);
});
