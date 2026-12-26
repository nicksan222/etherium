import { join } from 'node:path';

import { expect, test } from 'vite-plus/test';

import { lint } from '#tooling/oxc/lint.ts';

import plugin from '../index.ts';
import { wiringProblems } from './wiring.ts';

const rules = { 'events/alpha': 'error', 'eslint/max-depth': 'warn' } as const;

const files = ['alpha.ts', 'alpha.test.ts'];

type Wiring = { config: Parameters<typeof wiringProblems>[1]; files: string[] };

type Case = [name: string, change: Partial<Wiring>, named: string];

test('accepts rules enabled as errors with a test beside them', () => {
  expect(wiringProblems(['alpha'], { rules }, files)).toEqual([]);
  expect(
    wiringProblems(
      ['alpha'],
      {
        rules: { 'events/alpha': ['error', { strict: true }] },
        overrides: [{ files: ['*.ts'], rules }, { files: ['*.js'] }]
      },
      files
    )
  ).toEqual([]);
});

test.for<Case>([
  ['not enabled', { config: {} }, 'Enable events/alpha'],
  ['enabled as a warning', { config: { rules: { 'events/alpha': 'warn' } } }, 'events/alpha'],
  [
    'enabled as a warning with options',
    { config: { rules: { 'events/alpha': ['warn', {}] } } },
    'events/alpha'
  ],
  [
    'turned off in an override',
    { config: { rules, overrides: [{ files: ['*.ts'], rules: { 'events/alpha': 'off' } }] } },
    'events/alpha'
  ],
  [
    'enabled only in an override',
    { config: { overrides: [{ files: ['*.ts'], rules }] } },
    'Enable events/alpha'
  ],
  [
    'unknown to the plugin',
    { config: { rules: { ...rules, 'events/gone': 'off' } } },
    'events/gone'
  ],
  ['without a test', { files: ['alpha.ts'] }, 'alpha.test.ts'],
  ['written but not registered', { files: [...files, 'beta.ts', 'beta.test.ts'] }, 'beta']
])('reports a rule %s exactly once', ([, change, named]) => {
  const wiring: Wiring = { config: { rules }, files, ...change };
  const problems = wiringProblems(['alpha'], wiring.config, wiring.files);

  expect(problems).toHaveLength(1);
  expect(problems[0]).toContain(named);
});

test('the registry, the lint configuration and the rules folder agree', () => {
  const folder = join(import.meta.dirname, '../rules');

  expect(
    wiringProblems(Object.keys(plugin.rules), lint, [
      ...new Bun.Glob('*').scanSync({ cwd: folder })
    ])
  ).toEqual([]);
});
