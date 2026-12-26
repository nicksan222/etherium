import { expect, test } from 'vite-plus/test';

type Group = {
  patterns: string[];
  'exclude-patterns'?: string[];
  'update-types'?: string[];
};

type Update = { 'package-ecosystem': string; directory?: string; groups: Record<string, Group> };

const github = new URL('../../../.github/', import.meta.url);

async function readYaml(path: string): Promise<unknown> {
  return Bun.YAML.parse(await Bun.file(new URL(path, github)).text());
}

const { updates } = (await readYaml('dependabot.yml')) as { updates: Update[] };

/** Whether Dependabot may put a patch of this package in the group that merges by itself. */
function mergesItself({ groups }: Update, name: string): boolean {
  const { patterns = [], 'exclude-patterns': excluded = [] } = groups.patches ?? {};
  const matches = (pattern: string) => new Bun.Glob(pattern.replaceAll('*', '**')).match(name);

  return patterns.some(matches) && !excluded.some(matches);
}

test('Dependabot watches both lockfiles and the actions', () => {
  expect(
    updates.map(({ 'package-ecosystem': ecosystem, directory }) => [ecosystem, directory])
  ).toEqual([
    ['bun', '/'],
    ['npm', '/apps/twenty'],
    ['github-actions', undefined]
  ]);
});

test.for(updates.map((update) => [update['package-ecosystem'], update] as const))(
  'only %s patches are in the group that merges by itself',
  ([, update]) => {
    expect(update.groups.patches?.['update-types']).toEqual(['patch']);
  }
);

test.for([
  ['/apps/twenty', 'twenty-sdk'],
  ['/apps/twenty', 'twenty-client-sdk'],
  ['/apps/twenty', 'twenty-ui'],
  ['/', 'vite-plus'],
  ['/', 'vitest'],
  ['/', '@vitest/coverage-v8'],
  ['/', 'astro'],
  ['/', '@astrojs/check']
] as const)('in %s a person merges every update of %s', ([directory, name]) => {
  const update = updates.find((candidate) => candidate.directory === directory);

  expect(update && mergesItself(update, name)).toBe(false);
});

test('patches of other packages merge by themselves', () => {
  expect(updates.every((update) => mergesItself(update, 'typescript'))).toBe(true);
});

test('the Twenty packages move together', () => {
  const app = updates.find(({ directory }) => directory === '/apps/twenty');

  expect(app?.groups.twenty).toEqual({ patterns: ['twenty-*'] });
});

test('auto-merge accepts only patches in that group and never checks out a pull request', async () => {
  const workflow = JSON.stringify(await readYaml('workflows/dependabot-auto-merge.yml'));

  expect(workflow).toContain("dependency-group == 'patches'");
  expect(workflow).toContain("update-type == 'version-update:semver-patch'");
  expect(workflow).not.toContain('actions/checkout');
});
