import { expect, test } from 'vite-plus/test';

import { lintRule } from '../test/lint-rule.ts';
import { layoutProblem } from './source-layout.ts';

const empty = 'export {};';

/** Lints one trivial module per path and returns the rejected paths. */
async function rejected(paths: string[]): Promise<string[]> {
  const findings = await lintRule(
    'source-layout',
    Object.fromEntries(paths.map((path) => [path, path.endsWith('.astro') ? '---\n---\n' : empty]))
  );

  return findings.map((finding) => finding.slice(0, finding.indexOf(':')));
}

test('planned files are accepted in both apps, and other workspaces are left alone', async () => {
  expect(
    await rejected([
      'apps/twenty/src/application-config.ts',
      'apps/twenty/src/default-role.ts',
      'apps/twenty/src/environment.ts',
      'apps/twenty/src/environment.test.ts',
      'apps/twenty/src/environment.integration-test.ts',
      'apps/twenty/src/__tests__/run-twenty.ts',
      'apps/twenty/src/__tests__/schema.integration-test.ts',
      'apps/twenty/src/commands/approve-event.ts',
      'apps/twenty/src/constants/universal-identifiers.ts',
      'apps/twenty/src/domain/money/amount.test.ts',
      'apps/twenty/src/front-components/event-card.test.tsx',
      'apps/twenty/src/front-components/event-card.tsx',
      'apps/twenty/src/objects/event.ts',
      'apps/twenty/src/repositories/events.integration-test.ts',
      'apps/twenty/src/workflows/remind-guests/send-email.code.ts',
      'apps/landing/src/components/EventCard.astro',
      'apps/landing/src/components/date-picker.tsx',
      'apps/landing/src/i18n/it.ts',
      'apps/landing/src/layouts/Base.astro',
      'apps/landing/src/pages/404.astro',
      'apps/landing/src/pages/events/[slug].astro',
      'apps/landing/src/pages/[lang]/[...eventPath].astro',
      'apps/landing/src/pages/index.astro',
      'apps/landing/src/pages/sitemap.xml.ts',
      'apps/landing/astro.config.ts',
      'apps/twenty/scripts/Utils.ts',
      'packages/money/src/utils/Money.ts',
      'tooling/scripts/helpers.ts'
    ])
  ).toEqual([]);
});

test('files outside the planned folders are rejected', async () => {
  const paths = [
    'apps/landing/src/env.ts',
    'apps/landing/src/lib/a.ts',
    'apps/twenty/src/constructor/a.ts',
    'apps/twenty/src/event.ts',
    'apps/twenty/src/pages/a.ts',
    'apps/twenty/src/services/a.ts'
  ];

  expect(await rejected(paths)).toEqual(paths);
});

test('catch-all names are rejected at any depth', async () => {
  const paths = [
    'apps/landing/src/components/Helpers.astro',
    'apps/landing/src/components/common/a.ts',
    'apps/twenty/src/commands/helpers.test.ts',
    'apps/twenty/src/domain/events/utils/a.ts',
    'apps/twenty/src/domain/utils.ts',
    'apps/twenty/src/utils/money.ts'
  ];

  expect(await rejected(paths)).toEqual(paths);
});

test('names follow the case of their kind of file', async () => {
  const paths = [
    'apps/landing/src/components/[slug].astro',
    'apps/landing/src/components/event-card.astro',
    'apps/landing/src/layouts/Base.ts',
    'apps/landing/src/pages/AboutUs.astro',
    'apps/twenty/src/domain/Billing/amount.ts',
    'apps/twenty/src/domain/Money.ts',
    'apps/twenty/src/domain/[slug].ts',
    'apps/twenty/src/domain/__tests__/amount.ts',
    'apps/twenty/src/domain/money.code.ts',
    'apps/twenty/src/domain/money.service.ts',
    'apps/twenty/src/domain/unit_price.ts',
    'apps/twenty/src/objects/event.mts',
    'apps/twenty/src/repositories/events.integration-test.tsx'
  ];

  expect(await rejected(paths)).toEqual(paths);
});

test('an index file may hold code but not re-export other modules', async () => {
  const message = 'Import from the file that defines the value and delete this re-export.';

  expect(
    await lintRule('source-layout', {
      'apps/landing/src/components/index.ts': "export { default } from './date-picker.tsx';",
      'apps/landing/src/pages/api/index.ts': 'export const GET = () => new Response();',
      'apps/landing/src/pages/index.astro': "---\nexport { a } from '../i18n/it.ts';\n---\n",
      'apps/twenty/src/commands/index.ts': "import { a } from './a';\nexport { a as b };",
      'apps/twenty/src/constants/index.ts': "import a from './a';\nexport default a;",
      'apps/twenty/src/domain/index.ts': "export * from './money';",
      'apps/twenty/src/domain/money/index.ts': "export type { Money } from './money';",
      'apps/twenty/src/domain/dates/index.ts': 'const a = 1;\nexport { a };\nexport default a;',
      'apps/twenty/src/domain/names.ts': "export { a } from './a';"
    })
  ).toEqual([
    `apps/landing/src/components/index.ts: ${message}`,
    `apps/twenty/src/commands/index.ts: ${message}`,
    `apps/twenty/src/constants/index.ts: ${message}`,
    `apps/twenty/src/domain/index.ts: ${message}`,
    `apps/twenty/src/domain/money/index.ts: ${message}`
  ]);
});

test('messages say where the file goes, also for Windows paths', () => {
  expect(layoutProblem('C:\\repo\\apps\\twenty\\src\\domain\\money.ts')).toBeUndefined();

  expect(layoutProblem('C:\\repo\\apps\\twenty\\src\\utils\\money.ts')).toBe(
    'Name this file or folder after what it holds instead of utils, helpers or common.'
  );

  expect(layoutProblem('C:\\repo\\apps\\landing\\src\\lib\\a.ts')).toBe(
    'Move this file to a folder of apps/landing/src: pages, layouts, components, styles, assets, i18n.'
  );

  expect(layoutProblem('C:\\repo\\apps\\twenty\\src\\lib\\a.ts')).toMatch(
    /^Move this file to a folder of apps\/twenty\/src: .*domain.*objects/
  );

  expect(layoutProblem('C:\\repo\\apps\\twenty\\src\\domain\\Money.ts')).toBe(
    'Name files and folders in kebab-case and end files in .ts or .tsx, unit tests in .test.ts or .test.tsx and integration tests in .integration-test.ts.'
  );

  expect(layoutProblem('C:\\repo\\apps\\landing\\src\\components\\card.astro')).toBe(
    'Name Astro components and layouts in PascalCase, such as EventCard.astro.'
  );

  expect(layoutProblem('C:\\repo\\apps\\landing\\src\\pages\\About.astro')).toBe(
    'Name pages after their URL in kebab-case, or after a route parameter such as [slug].astro.'
  );
});
