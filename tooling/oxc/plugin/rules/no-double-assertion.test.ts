import { expect, test } from 'vite-plus/test';

import { lintRule } from '../test/lint-rule.ts';

const message =
  'Narrow the value with a type guard or correct its declared type instead of asserting it through unknown, any or never.';

test('rejects assertions chained through a type that accepts everything', async () => {
  const diagnostics = await lintRule('no-double-assertion', {
    'apps/twenty/src/domain/unknown.ts': 'const value = input as unknown as string;',
    'apps/twenty/src/commands/angle.ts': 'const value = <string><any>input;',
    'apps/twenty/src/front-components/never.tsx': 'const value = input as never as string;',
    'apps/landing/src/i18n/wrapped.ts': `const grouped = (input as unknown) as string;
const present = (input as any)! as string;
const checked = (input as unknown satisfies unknown) as string;`,
    'packages/money/src/chain.ts': 'const value = input as unknown as string as Currency;',
    'tooling/scripts/mixed.ts': 'const value = <string>(input as unknown);'
  });

  expect(diagnostics).toEqual([
    `apps/landing/src/i18n/wrapped.ts: ${message}`,
    `apps/landing/src/i18n/wrapped.ts: ${message}`,
    `apps/landing/src/i18n/wrapped.ts: ${message}`,
    `apps/twenty/src/commands/angle.ts: ${message}`,
    `apps/twenty/src/domain/unknown.ts: ${message}`,
    `apps/twenty/src/front-components/never.tsx: ${message}`,
    `packages/money/src/chain.ts: ${message}`,
    `tooling/scripts/mixed.ts: ${message}`
  ]);
});

test('allows single assertions, separate values and tests', async () => {
  const double = 'const value = input as unknown as string;';

  const diagnostics = await lintRule('no-double-assertion', {
    'apps/twenty/src/domain/single.ts': `const narrowed = input as string;
const constant = ['a'] as const;
const widened = input as unknown;
const checked = input satisfies unknown as string;
const parsed = parse(input as unknown) as string;`,
    'apps/twenty/src/domain/fixture.test.ts': double,
    'apps/twenty/src/schema.integration-test.ts': double,
    'apps/twenty/src/__tests__/server.ts': double,
    'elsewhere/value.ts': double
  });

  expect(diagnostics).toEqual([]);
});
