import { expect, test } from 'vite-plus/test';

import { lintRule } from '../test/lint-rule.ts';

const message =
  'Pass the caught error as the cause of the new one: `new Error(message, { cause })`.';

/** Wraps the body of a catch clause that binds `error`. */
const caught = (body: string) => `try { run(); } catch (error) { ${body} }`;

test('rejects errors that replace the caught one', async () => {
  const diagnostics = await lintRule('preserve-error-cause', {
    'apps/landing/src/i18n/thrown.ts': caught(`throw new Error('operation failed');`),
    'apps/twenty/src/commands/bare.ts': caught(`throw new Error();`),
    'apps/twenty/src/commands/message.ts': caught(`throw new Error(error.message);`),
    'apps/twenty/src/commands/nested.ts': caught(
      'if (fatal) { const failure = new Error(`failed: ${error}`); report(failure); }'
    ),
    'apps/twenty/src/commands/other-cause.ts': `const cause = new TypeError();
${caught(`throw new Error('failed', { cause });`)}`,
    'packages/money/src/computed-key.ts': caught(`throw new Error(labels[error.code]);`),
    'tooling/scripts/call.ts': caught(`throw Error('failed');`)
  });

  expect(diagnostics).toEqual([
    `apps/landing/src/i18n/thrown.ts: ${message}`,
    `apps/twenty/src/commands/bare.ts: ${message}`,
    `apps/twenty/src/commands/message.ts: ${message}`,
    `apps/twenty/src/commands/nested.ts: ${message}`,
    `apps/twenty/src/commands/other-cause.ts: ${message}`,
    `packages/money/src/computed-key.ts: ${message}`,
    `tooling/scripts/call.ts: ${message}`
  ]);
});

test('recognizes every built-in constructor and its aliases', async () => {
  const diagnostics = await lintRule('preserve-error-cause', {
    'apps/twenty/src/domain/aggregate.ts': `${caught(`throw new AggregateError(failures, 'failed');`)}
${caught(`throw new AggregateError(failures, 'failed', { cause: null });`)}
${caught(`throw new AggregateError([error.message], 'failed');`)}`,
    'apps/twenty/src/domain/alias.ts': `const Failure = Error;
${caught(`throw new Failure('failed');`)}`,
    'apps/twenty/src/domain/global.ts': caught(`throw new globalThis.Error('failed');`),
    'apps/twenty/src/domain/subclass.ts': caught(`throw new TypeError('failed');`)
  });

  expect(diagnostics).toEqual([
    `apps/twenty/src/domain/aggregate.ts: ${message}`,
    `apps/twenty/src/domain/aggregate.ts: ${message}`,
    `apps/twenty/src/domain/aggregate.ts: ${message}`,
    `apps/twenty/src/domain/alias.ts: ${message}`,
    `apps/twenty/src/domain/global.ts: ${message}`,
    `apps/twenty/src/domain/subclass.ts: ${message}`
  ]);
});

test('checks the effective cause property', async () => {
  const diagnostics = await lintRule('preserve-error-cause', {
    'apps/twenty/src/domain/computed-name.ts': `const cause = 'other';
${caught(`throw new Error('failed', { [cause]: error });`)}`,
    'apps/twenty/src/domain/computed-overwrite.ts': caught(
      `throw new Error('failed', { cause: error, [key]: null });`
    ),
    'apps/twenty/src/domain/spread-overwrite.ts': caught(
      `throw new Error('failed', { cause: error, ...options });`
    ),
    'apps/twenty/src/domain/static-overwrite.ts': caught(
      `throw new Error('failed', { cause: error, ['cause']: null });`
    )
  });

  expect(diagnostics).toEqual([
    `apps/twenty/src/domain/computed-name.ts: ${message}`,
    `apps/twenty/src/domain/computed-overwrite.ts: ${message}`,
    `apps/twenty/src/domain/spread-overwrite.ts: ${message}`,
    `apps/twenty/src/domain/static-overwrite.ts: ${message}`
  ]);
});

test('allows wrappers that keep the caught error', async () => {
  const diagnostics = await lintRule('preserve-error-cause', {
    'apps/twenty/src/domain/kept.ts': `${caught(`throw new Error(error.message, { cause: error });`)}
${caught(`throw new Error('failed', { ...options, ['cause']: error });`)}
${caught(`throw new Error('failed', { cause: error as Error } satisfies ErrorOptions);`)}
${caught(`throw new AggregateError([first, error], 'failed');`)}
${caught(`throw new AggregateError(failures, 'failed', { cause: error });`)}
try { run(); } catch (cause) { throw new Error('failed', { cause }); }`
  });

  expect(diagnostics).toEqual([]);
});

test('follows constants to the cause they hold', async () => {
  const diagnostics = await lintRule('preserve-error-cause', {
    'apps/twenty/src/domain/constant.ts': `${caught(`const cause = error as Error;
throw new Error(cause.message, { cause });`)}
${caught(`const options = { cause: error }; throw new Error('failed', options);`)}
${caught(`const failures = [error]; throw new AggregateError(failures, 'failed');`)}`,
    'apps/twenty/src/domain/lost.ts': `${caught(`const cause = error.code;
throw new Error('failed', { cause });`)}
${caught(`const { cause } = error; throw new Error('failed', { cause });`)}
${caught(`const a = b; const b = a; throw new Error('failed', { cause: a });`)}`
  });

  expect(diagnostics).toEqual(
    Array.from({ length: 3 }, () => `apps/twenty/src/domain/lost.ts: ${message}`)
  );
});

test('ignores unrelated failures, local and imported classes, nested functions and tests', async () => {
  const lossy = caught(`throw new Error('failed');`);

  const diagnostics = await lintRule('preserve-error-cause', {
    'apps/twenty/src/domain/function.ts': caught(`return () => new Error(error.message);`),
    'apps/twenty/src/domain/local.ts': `class Error {}
${lossy}`,
    'apps/twenty/src/domain/imported.ts': `import { Error } from './errors.ts';
${lossy}`,
    'apps/twenty/src/domain/member.ts': caught(
      `const invalid = new Error(result.error); report(invalid, error);`
    ),
    'apps/twenty/src/domain/unrelated.ts': `${caught(
      `if (!input.valid) throw new Error('input invalid'); throw error;`
    )}
throw new Error('outside');`,
    'apps/twenty/src/domain/fixture.test.ts': lossy,
    'elsewhere/value.ts': lossy
  });

  expect(diagnostics).toEqual([]);
});
