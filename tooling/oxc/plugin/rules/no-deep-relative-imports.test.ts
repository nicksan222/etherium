import { expect, test } from 'vite-plus/test';

import { lintRule } from '../test/lint-rule.ts';

test('rejects every kind of module edge that climbs two or more folders', async () => {
  const path = 'packages/money/src/rates/a.ts';

  const diagnostics = await lintRule('no-deep-relative-imports', {
    [path]: `import '../x';
import '../../x';
import '../..';
export * from './../../../x';
export { y } from '../../y';
type T = import('..\\\\..\\\\x').T;
import x = require('./../../x');
const z = import('../folder/../../x');
require('../../x');`
  });

  expect(diagnostics).toHaveLength(8);
  expect(new Set(diagnostics)).toEqual(
    new Set([
      `${path}: Import through a "#…" alias, declared under "imports" in the nearest package.json, instead of climbing two or more folders.`
    ])
  );
});

test('names the alias of each project, in tests too', async () => {
  const source = `import type { X } from '../../x.ts';`;

  const diagnostics = await lintRule('no-deep-relative-imports', {
    'apps/landing/src/components/form/field.ts': source,
    'apps/twenty/src/domain/money/round.ts': source,
    'apps/twenty/src/domain/money/round.test.ts': source,
    'tooling/scripts/ci/lanes.ts': source
  });

  expect(diagnostics).toEqual([
    'apps/landing/src/components/form/field.ts: Import through the "#landing/…" alias instead of climbing two or more folders.',
    'apps/twenty/src/domain/money/round.test.ts: Import through the "src/…" alias instead of climbing two or more folders.',
    'apps/twenty/src/domain/money/round.ts: Import through the "src/…" alias instead of climbing two or more folders.',
    'tooling/scripts/ci/lanes.ts: Import through a "#…" alias, declared under "imports" in the nearest package.json, instead of climbing two or more folders.'
  ]);
});

test('allows shallow edges, aliases and paths that are not imports', async () => {
  const diagnostics = await lintRule('no-deep-relative-imports', {
    'apps/twenty/src/domain/money/round.ts': `import './x';
import '../x';
import '../x/../y';
import 'src/domain/x';
const text = '../../x';
const url = new URL('../../', import.meta.url);
function load(require: (path: string) => void) { require('../../x'); }
const lazy = (path: string) => import(path);`,
    'apps/landing/src/components/form/field.ts': `import '#landing/i18n/it.ts';`
  });

  expect(diagnostics).toEqual([]);
});
