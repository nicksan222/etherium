import { expect, test } from 'vite-plus/test';

import { checkPrerequisites } from './prerequisites.ts';
import type { Versions } from './prerequisites.ts';

const required: Versions = {
  node: '24.5.0',
  yarn: '4.18.1',
  twenty: '2.75.0',
  rootInstalled: true,
  twentyAppInstalled: true
};

test('accepts the required versions with both projects installed', () => {
  expect(checkPrerequisites(required, required)).toEqual([]);
});

test('accepts a newer Node of the same major', () => {
  expect(checkPrerequisites({ ...required, node: '24.24.0' }, required)).toEqual([]);
});

test.for(['22.24.0', '24.4.9', '25.0.0'])('rejects Node %s, naming both versions', (node) => {
  const problems = checkPrerequisites({ ...required, node }, required);

  expect(problems).toHaveLength(1);
  expect(problems[0]).toContain(node);
  expect(problems[0]).toContain('24.5.0');
});

test('names the command that installs a missing Twenty CLI', () => {
  const problems = checkPrerequisites({ ...required, twenty: undefined }, required);

  expect(problems).toHaveLength(1);
  expect(problems[0]).toContain('npm install -g twenty@2.75.0');
});

test('rejects another version of the Twenty CLI, naming both versions', () => {
  const problems = checkPrerequisites({ ...required, twenty: '2.76.0' }, required);

  expect(problems).toHaveLength(1);
  expect(problems[0]).toContain('2.76.0');
  expect(problems[0]).toContain('npm install -g twenty@2.75.0');
});

test('points a wrong or missing Yarn to corepack', () => {
  for (const yarn of ['1.22.22', undefined]) {
    const problems = checkPrerequisites({ ...required, yarn }, required);

    expect(problems).toHaveLength(1);
    expect(problems[0]).toContain('corepack enable');
  }
});

test.for(['rootInstalled', 'twentyAppInstalled'] as const)(
  'names the --install command when %s is false',
  (project) => {
    const problems = checkPrerequisites({ ...required, [project]: false }, required);

    expect(problems).toHaveLength(1);
    expect(problems[0]).toContain('node tooling/scripts/prerequisites.ts --install');
  }
);

test('reports every problem at once', () => {
  const problems = checkPrerequisites(
    {
      node: '22.0.0',
      yarn: undefined,
      twenty: undefined,
      rootInstalled: false,
      twentyAppInstalled: false
    },
    required
  );

  expect(problems).toHaveLength(5);
});
