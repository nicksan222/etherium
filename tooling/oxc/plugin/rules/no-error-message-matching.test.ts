import { expect, test } from 'vite-plus/test';

import { lintRule } from '../test/lint-rule.ts';

const message =
  'Branch on the class, code or kind of the caught error instead of its message, whose wording can change.';

/** Wraps the body of a catch clause that binds `error`. */
const caught = (body: string) => `try { run(); } catch (error) { ${body} }`;

const matches = (path: string, count: number) =>
  Array.from({ length: count }, () => `${path}: ${message}`);

test('rejects branches on the text of a caught error', async () => {
  const diagnostics = await lintRule('no-error-message-matching', {
    'apps/landing/src/i18n/switch.ts': caught(`switch (error.message) { case 'missing': break; }`),
    'apps/twenty/src/commands/comparison.ts': caught(`const a = error.message === 'busy';
const b = 'busy' != error.message;
const c = (error.message! satisfies string) !== 'busy';`),
    'apps/twenty/src/commands/condition.ts': caught(`if (error.message) retry();
while (error.message) retry();
const text = error.message ? 'a' : 'b';`),
    'packages/money/src/pattern.ts': caught(`/busy/.test(error.message);
/busy/.exec(error.message);
['busy'].includes(error.message);`),
    'tooling/scripts/text.ts': caught(`error.message.includes('busy');
(<string>error.message).startsWith('busy');
error.message?.endsWith('busy');
error['message'].match(/busy/);
error.message.search(/busy/);
(error as Error).message.indexOf('busy');`)
  });

  expect(diagnostics).toEqual([
    ...matches('apps/landing/src/i18n/switch.ts', 1),
    ...matches('apps/twenty/src/commands/comparison.ts', 3),
    ...matches('apps/twenty/src/commands/condition.ts', 3),
    ...matches('packages/money/src/pattern.ts', 3),
    ...matches('tooling/scripts/text.ts', 6)
  ]);
});

test('follows aliases and destructuring of the caught error', async () => {
  const diagnostics = await lintRule('no-error-message-matching', {
    'apps/twenty/src/domain/alias.ts': caught(`const failure = error as Error;
const { message: text } = failure;
const wording = error.message;
if (text === 'busy' || wording.includes('busy')) retry();`),
    'apps/twenty/src/domain/cause.ts': caught(`error.cause.message.includes('busy');`),
    'apps/twenty/src/domain/pattern.ts': `try { run(); } catch ({ message }) {
if (message === 'busy') retry(); }`
  });

  expect(diagnostics).toEqual([
    ...matches('apps/twenty/src/domain/alias.ts', 2),
    ...matches('apps/twenty/src/domain/cause.ts', 1),
    ...matches('apps/twenty/src/domain/pattern.ts', 1)
  ]);
});

test('follows the text through fallbacks and normalisation', async () => {
  const diagnostics = await lintRule('no-error-message-matching', {
    'apps/twenty/src/domain/fallback.ts': caught(`
const text = error instanceof Error ? error.message : String(error);
if (text.includes('busy')) retry();
const failure = error instanceof Error ? error : new Error('unknown');
if (failure.message === 'busy') retry();
if ((error.message ?? '').startsWith('busy')) retry();
if ((error.code || error.message) === 'busy') retry();
const known = error instanceof Error && error.message;
if (known === 'busy') retry();`),
    'apps/twenty/src/domain/normalised.ts': caught(`
if (error.message.toLowerCase().includes('busy')) retry();
if (error.message?.trim().toUpperCase() === 'BUSY') retry();`)
  });

  expect(diagnostics).toEqual([
    ...matches('apps/twenty/src/domain/fallback.ts', 5),
    ...matches('apps/twenty/src/domain/normalised.ts', 2)
  ]);
});

test('allows typed branches, reporting the text and unrelated messages', async () => {
  const matching = caught(`if (error.message.includes('busy')) retry();`);

  const diagnostics = await lintRule('no-error-message-matching', {
    'apps/twenty/src/domain/typed.ts': caught(`log(error.message);
if (error.code === 'SQLITE_BUSY') retry();
const { message, code } = error;
if (code === 'busy') log(message);
const shown = error.message || 'Unknown';
if (shown.length > 80) log(error.code.toLowerCase() === 'busy');
const result = error instanceof Known ? { message: error.message } : classify(error);`),
    'apps/twenty/src/domain/shadowed.ts': caught(`log(error);
function nested(error) { if (error.message.includes('x')) run(); }`),
    'apps/twenty/src/domain/unrelated.ts': `if (mail.message.includes('x')) run();
const loop = again; const again = loop; if (loop.message === 'x') run();
${caught(`if (error[message] === 'busy') retry();`)}`,
    'apps/twenty/src/domain/fixture.test.ts': matching,
    'elsewhere/value.ts': matching
  });

  expect(diagnostics).toEqual([]);
});
