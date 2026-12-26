import { expect, test } from 'vite-plus/test';

import {
  findDeletions,
  parseApprovals,
  reviewDeletions,
  unapprovedDeletions
} from './schema-deletions.ts';

/** Unedited output of `twenty app plan --prune --json`, CLI and server 2.75.0. */
function fixture(name: string): Promise<unknown> {
  return Bun.file(new URL(`./fixtures/${name}.json`, import.meta.url)).json();
}

const nothing = { create: 0, update: 0, delete: 0, destructive: 0, cascaded: 0 };

/** A plan that changes nothing, except for the given parts of its data. */
function planWith(data: Record<string, unknown>): Record<string, unknown> {
  return {
    schemaVersion: 1,
    ok: true,
    data: {
      plan: true,
      inferDeletionFromMissingEntities: true,
      actions: [],
      summary: nothing,
      ...data
    }
  };
}

function plan(actions: unknown[], summary: Partial<typeof nothing> = {}): Record<string, unknown> {
  return planWith({ actions, summary: { ...nothing, ...summary } });
}

function deletion(
  metadataName: string,
  flatEntity: Record<string, unknown>,
  cascadedFrom?: string
) {
  return {
    type: 'delete',
    metadataName,
    universalIdentifier: flatEntity.universalIdentifier,
    flatEntity,
    cascadedFromUniversalIdentifier: cascadedFrom
  };
}

const price = { type: 'fieldMetadata', name: 'rentalItem.price' };

const view = { type: 'view', name: 'rentalItem.all' };

const priceApproval = { ...price, reason: 'Replaced by the price list.' };

test('a plan that changes nothing deletes nothing', () => {
  expect(findDeletions(plan([]))).toEqual([]);
});

test('a plan that adds a field deletes nothing', async () => {
  expect(findDeletions(await fixture('adds-field'))).toEqual([]);
});

test('a deleted field is one deletion, without the view columns that go with it', async () => {
  expect(findDeletions(await fixture('deletes-field'))).toEqual([
    // The plan names the object only by identifier when nothing else about it changes.
    { type: 'fieldMetadata', name: '4300a9a7-c0c1-4cd3-a3b4-8bd70bd72ebd.price' }
  ]);
});

test('a deleted object is one deletion, next to the relation field other objects lose', async () => {
  expect(findDeletions(await fixture('deletes-object'))).toEqual([
    { type: 'fieldMetadata', name: '4300a9a7-c0c1-4cd3-a3b4-8bd70bd72ebd.depot' },
    { type: 'objectMetadata', name: 'depot' }
  ]);
});

test('a removed select option carries its field and its value, since labels can repeat', async () => {
  expect(findDeletions(await fixture('deletes-option'))).toEqual([
    {
      type: 'fieldMetadataOption',
      name: '4300a9a7-c0c1-4cd3-a3b4-8bd70bd72ebd.status.BROKEN'
    }
  ]);
});

test('a field carries the name of its object when the plan contains it', () => {
  const object = {
    type: 'update',
    metadataName: 'objectMetadata',
    flatEntity: { universalIdentifier: 'object', nameSingular: 'rentalItem' }
  };
  const field = deletion('fieldMetadata', {
    universalIdentifier: 'field',
    name: 'price',
    objectMetadataUniversalIdentifier: 'object'
  });

  expect(findDeletions(plan([object, field], { delete: 1, destructive: 1 }))).toEqual([price]);
});

test('an entity without a name is reported by its identifier', () => {
  const column = deletion('viewField', { universalIdentifier: 'column', label: null });

  expect(findDeletions(plan([column], { delete: 1 }))).toEqual([
    { type: 'viewField', name: 'column' }
  ]);
});

test('a field that goes with something other than an object or a field is still reported', () => {
  const role = deletion('role', { universalIdentifier: 'role', label: 'Planner' });
  const field = deletion('fieldMetadata', { universalIdentifier: 'field', name: 'price' }, 'role');

  expect(findDeletions(plan([role, field], { delete: 2, destructive: 1 }))).toEqual([
    { type: 'role', name: 'Planner' },
    { type: 'fieldMetadata', name: 'price' }
  ]);
});

test.for(['elsewhere', 'column'])(
  'a deletion that follows from no other in the plan is still reported (%s)',
  (cascadedFrom) => {
    const column = deletion('viewField', { universalIdentifier: 'column' }, cascadedFrom);

    expect(findDeletions(plan([column], { delete: 1 }))).toHaveLength(1);
  }
);

test.for([
  ['nothing', undefined],
  ['null', null],
  ['text', 'No changes.'],
  ['a list', []],
  ['an empty object', {}],
  ['another schema version', { ...plan([]), schemaVersion: 2 }],
  ['no result', { ...plan([]), ok: undefined }],
  ['no data', { ...plan([]), data: undefined }],
  ['the output of another command', planWith({ plan: undefined })],
  ['no actions', planWith({ actions: undefined })],
  ['no summary', planWith({ summary: undefined })],
  ['an action that is not an object', plan(['delete'])],
  ['an unknown action type', plan([{ type: 'replace', metadataName: 'fieldMetadata' }])],
  ['an action without the kind of entity', plan([{ type: 'delete' }], { delete: 1 })],
  ['a deletion that names nothing', plan([{ type: 'delete', metadataName: 'view' }], { delete: 1 })]
] as const)('refuses to read %s as a plan and says how to fix it', ([, value]) => {
  expect(() => findDeletions(value)).toThrow(
    /Cannot tell what the plan deletes: .+schema-deletions/
  );
});

test('a plan Twenty rejected fails with its reason, not with advice about the format', async () => {
  const rejected = await fixture('rejected');

  expect(() => findDeletions(rejected)).toThrow(
    /^Twenty could not plan the change.+"fieldMetadata property \\"type\\" cannot be updated"/s
  );
});

test.for([false, null, undefined])(
  'refuses a plan made without --prune, which hides deletions (%s)',
  (inferDeletionFromMissingEntities) => {
    expect(() => findDeletions(planWith({ inferDeletionFromMissingEntities }))).toThrow(
      'it was made without --prune'
    );
  }
);

test.for(['delete', 'destructive', 'cascaded'])(
  'refuses a plan whose summary counts another number of %s changes',
  (count) => {
    expect(() => findDeletions(plan([], { [count]: 1 }))).toThrow(`"${count}"`);
  }
);

test('an approval covers the deletion with its type and name', () => {
  expect(unapprovedDeletions([price, view], [priceApproval])).toEqual([view]);
  expect(unapprovedDeletions([price], [{ ...priceApproval, type: 'view' }])).toEqual([price]);
});

test('an approval covers one deletion, not every one that shares its name', () => {
  expect(unapprovedDeletions([view, view], [{ ...view, reason: 'Unused.' }])).toEqual([view]);
});

test('the review asks to restore or approve each unapproved deletion', () => {
  const problems = reviewDeletions([price, view], [priceApproval]);

  expect(problems).toHaveLength(1);
  expect(problems[0]).toContain('view rentalItem.all');
  expect(problems[0]).toContain('{ "type": "view", "name": "rentalItem.all", "reason": "" }');
});

test('the suggested approval is refused until someone writes the reason', () => {
  const [problem = ''] = reviewDeletions([view], []);
  const [suggestion = ''] = /\{.+\}/.exec(problem) ?? [];
  const approval: unknown = JSON.parse(suggestion);

  expect(approval).toMatchObject(view);
  expect(() => parseApprovals([approval])).toThrow('reason');
});

test('a change that deletes something must drop the approvals already used', () => {
  const problems = reviewDeletions([view], [priceApproval, { ...view, reason: 'Unused.' }]);

  expect(problems).toHaveLength(1);
  expect(problems[0]).toContain('fieldMetadata rentalItem.price');
  expect(problems[0]).toContain('Remove');
});

test('approvals already used do not fail a change that deletes nothing', () => {
  expect(reviewDeletions([], [priceApproval])).toEqual([]);
});

test('reads the approvals', () => {
  expect(parseApprovals([])).toEqual([]);
  expect(parseApprovals([priceApproval])).toEqual([priceApproval]);
});

test.for([
  ['no list', {}],
  ['an entry that is not an object', ['price']],
  ['an entry without a type', [{ ...priceApproval, type: undefined }]],
  ['an entry without a name', [{ ...priceApproval, name: '' }]],
  ['an entry without a reason', [price]],
  ['a blank reason', [{ ...priceApproval, reason: '  ' }]],
  ['an unknown key', [{ ...priceApproval, expires: '2027-01-01' }]]
] as const)('refuses approvals with %s', ([, content]) => {
  expect(() => parseApprovals(content)).toThrow(/approved-deletions\.json.+"reason"/);
});

test.for([
  ['deletes-field', 1, 'Unapproved deletion: fieldMetadata'],
  ['adds-field', 0, 'Schema deletions: 0'],
  ['rejected', 1, 'Twenty could not plan the change']
] as const)('the command given %s exits with %i', async ([name, exitCode, output]) => {
  const script = `${import.meta.dirname}/schema-deletions.ts`;
  const run = Bun.spawnSync(['bun', script, '-'], {
    stdin: new TextEncoder().encode(JSON.stringify(await fixture(name)))
  });

  expect(`${run.stdout}${run.stderr}`).toContain(output);
  expect(run.exitCode).toBe(exitCode);
});
