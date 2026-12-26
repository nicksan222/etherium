import { expect, test } from 'vite-plus/test';

import {
  importedSource,
  landingSource,
  productionSource,
  sourceFolder,
  testFile,
  toolingSource,
  twentyScript,
  twentySource
} from '../paths.ts';

/** The same file as Windows and as every other system name it. */
const spellings = (path: string) => [
  `C:\\repo\\${path.replaceAll('/', '\\')}`,
  `/home/dev/repo/${path}`
];

test.for([
  ['apps/twenty/src/objects/event.ts', 'objects'],
  ['apps/twenty/src/page-layouts/tabs/main.ts', 'page-layouts'],
  ['apps/twenty/src/default-role.ts', ''],
  ['apps/landing/src/pages/a.ts', undefined],
  ['apps/twenty/scripts/seed.ts', undefined]
] as const)('names the source folder of %s with either separator', ([path, folder]) => {
  expect(spellings(path).map(sourceFolder)).toEqual([folder, folder]);
});

test('locates a file in exactly one part of the repository', () => {
  const parts = (path: string) =>
    spellings(path).map((spelling) => [
      twentySource(spelling),
      twentyScript(spelling),
      landingSource(spelling),
      toolingSource(spelling)
    ]);

  const twice = (parts: (string | undefined)[]) => [parts, parts];

  expect(parts('apps/twenty/src/domain/a.ts')).toEqual(
    twice(['domain/a.ts', undefined, undefined, undefined])
  );
  expect(parts('apps/twenty/scripts/seed.ts')).toEqual(
    twice([undefined, 'seed.ts', undefined, undefined])
  );
  expect(parts('apps/landing/src/tooling/a.ts')).toEqual(
    twice([undefined, undefined, 'tooling/a.ts', undefined])
  );
  expect(parts('tooling/oxc/lint.ts')).toEqual(
    twice([undefined, undefined, undefined, 'oxc/lint.ts'])
  );
});

test('recognises tests and installation support with either separator', () => {
  for (const path of [
    'apps/twenty/src/domain/money.test.ts',
    'apps/twenty/src/a.integration-test.tsx',
    'apps/twenty/src/__tests__/server.ts'
  ])
    expect(spellings(path).map(testFile), path).toEqual([true, true]);

  for (const path of ['apps/twenty/src/domain/test.ts', 'apps/twenty/src/domain/latest.ts'])
    expect(spellings(path).map(testFile), path).toEqual([false, false]);
});

test('separates production source from tests and other files with either separator', () => {
  for (const [path, expected] of [
    ['apps/twenty/src/domain/money.ts', true],
    ['apps/landing/src/i18n/it.ts', true],
    ['packages/money/src/round.ts', true],
    ['tooling/scripts/prerequisites.ts', true],
    ['tooling/scripts/prerequisites.test.ts', false],
    ['apps/twenty/scripts/seed.ts', false],
    ['packages/money/build.ts', false]
  ] as const)
    expect(spellings(path).map(productionSource), path).toEqual([expected, expected]);
});

test('resolves relative and aliased imports to a source path with either separator', () => {
  for (const from of spellings('apps/twenty/src/commands/approve.ts')) {
    expect(importedSource(from, '../domain/money.ts')).toBe('domain/money.ts');
    expect(importedSource(from, 'src/domain/money.ts')).toBe('domain/money.ts');
    expect(importedSource(from, '../../scripts/seed.ts')).toBeUndefined();
    expect(importedSource(from, 'twenty-sdk/define')).toBeUndefined();
  }
});
