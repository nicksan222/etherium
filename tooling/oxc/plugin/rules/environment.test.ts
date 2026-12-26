import { expect, test } from 'vite-plus/test';

import { lintRule } from '../test/lint-rule.ts';

const message =
  'Read the variable in apps/twenty/src/environment.ts and pass its value in; ' +
  'only that file, src/__tests__ and the scripts read the environment.';

const landingMessage =
  'Write the value in the landing source: it is a static site and never reads an environment.';

const rejected = (paths: string[], text = message) => paths.map((path) => `${path}: ${text}`);

/** Places snippets in one folder that may not read the environment. */
const inDomain = (snippets: Record<string, string>) =>
  Object.fromEntries(
    Object.entries(snippets).map(([name, source]) => [`apps/twenty/src/domain/${name}.ts`, source])
  );

test('only the environment module, the installation support and the scripts read variables', async () => {
  const read = 'export const token = process.env.TOKEN;';

  expect(
    await lintRule('environment', {
      'apps/twenty/src/environment.ts': read,
      'apps/twenty/src/__tests__/server.ts': read,
      'apps/twenty/scripts/seed.ts': read,
      'tooling/scripts/ci/required-lanes.ts': 'export const token = Bun.env.TOKEN;',
      'apps/twenty/src/domain/environment.ts': read,
      'apps/twenty/src/logic-functions/send.ts': read,
      'apps/twenty/vite.integration.config.ts': read,
      'packages/money/src/environment.ts': read,
      'tooling/oxc/lint.ts': read,
      'vite.config.ts': read
    })
  ).toEqual(
    rejected([
      'apps/twenty/src/domain/environment.ts',
      'apps/twenty/src/logic-functions/send.ts',
      'apps/twenty/vite.integration.config.ts',
      'packages/money/src/environment.ts',
      'tooling/oxc/lint.ts',
      'vite.config.ts'
    ])
  );
});

test('the landing reads no environment at all', async () => {
  expect(
    await lintRule('environment', {
      'apps/landing/astro.config.ts': 'export const site = process.env.SITE;',
      'apps/landing/src/environment.ts': 'export const site = import.meta.env.PUBLIC_SITE;',
      'apps/landing/src/i18n/site.ts':
        "import { SITE } from 'astro:env/client'; export default SITE;",
      'apps/landing/src/layouts/Base.astro':
        '---\nconst site = import.meta.env.SITE;\n---\n<p>{site}</p>',
      'apps/landing/src/pages/root.ts': 'export const root = import.meta.url;'
    })
  ).toEqual(
    rejected(
      [
        'apps/landing/astro.config.ts',
        'apps/landing/src/environment.ts',
        'apps/landing/src/i18n/site.ts',
        'apps/landing/src/layouts/Base.astro'
      ],
      landingMessage
    )
  );
});

test('follows aliases, destructuring, globalThis and imports to the environment', async () => {
  const snippets = {
    alias: 'const runtime = process; export const token = runtime.env.TOKEN;',
    assignment: 'let env; ({ env } = process); export default env;',
    bun: "import { env } from 'bun'; export default env;",
    cast: 'export const token = (process as NodeJS.Process).env.TOKEN;',
    default: "import runtime from 'node:process'; export const token = runtime.env.TOKEN;",
    fallback: 'export function read({ env } = process) { return env; }',
    global: "export const token = globalThis['process'].env.TOKEN;",
    literal: "export const token = process['env'].TOKEN;",
    meta: 'const meta = import.meta; export const token = meta.env.TOKEN;',
    named: "import { env as variables } from 'process'; export default variables;",
    namespace: "import * as runtime from 'node:process'; export const { env } = runtime;",
    nested: 'export const { process: { env: { TOKEN } } = {} } = globalThis;',
    optional: 'export const token = process?.env?.TOKEN;',
    reexport: "export { env } from 'node:process';",
    spread: 'export const child = { ...Bun.env, TOKEN: "1" };',
    template: 'export const { [`env`]: env } = process;',
    write: 'process.env.TOKEN = "1";'
  };

  expect(await lintRule('environment', inDomain(snippets))).toEqual(
    rejected(Object.keys(inDomain(snippets)))
  );
});

test('ignores shadowed names, unknown keys, types, text and other members', async () => {
  expect(
    await lintRule(
      'environment',
      inDomain({
        dynamic: "const key = 'platform'; export const value = process[key];",
        local: 'export const read = (process: { env: string }) => process.env;',
        member:
          'export const load = (job: { env: string }) => { const { env } = job; return env; };',
        other: "import { argv } from 'node:process'; export const all = [argv, process.pid];",
        own: "import { env } from './own.ts'; export default env;",
        text: 'export const script = "process.env.TOKEN";',
        type: "import type { env } from 'node:process'; export type Both = typeof Bun.env | typeof env;"
      })
    )
  ).toEqual([]);
});
