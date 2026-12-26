import { expect, test } from 'vite-plus/test';

import { findDeletions, unapprovedDeletions } from './schema-deletions.ts';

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

const priceApproval = 'Deletes fieldMetadata rentalItem.price: replaced by the price list.';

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

test('a line of the description approves the deletion with its type and name', () => {
  const description = `## Approach\r\n\r\n${priceApproval}\r\n`;

  expect(unapprovedDeletions([price, view], description)).toEqual([view]);
  expect(unapprovedDeletions([price], `- ${priceApproval}`)).toEqual([]);
});

test.for([
  ['an empty description', ''],
  ['another type', 'Deletes view rentalItem.price: unused.'],
  ['a longer name', 'Deletes fieldMetadata rentalItem.priceList: unused.'],
  ['no reason', 'Deletes fieldMetadata rentalItem.price'],
  ['a blank reason', 'Deletes fieldMetadata rentalItem.price:  \nReplaced by the price list.'],
  ['the line inside a comment', `<!-- ${priceApproval} -->\n<!--\n${priceApproval}\n-->`],
  ['the line after a comment nobody closed', `<!--\n${priceApproval}`]
] as const)('%s approves nothing', ([, description]) => {
  expect(unapprovedDeletions([price], description)).toEqual([price]);
});

test('a line approves one deletion, not every one that shares its name', () => {
  const line = 'Deletes view rentalItem.all: unused.';

  expect(unapprovedDeletions([view, view], line)).toEqual([view]);
  expect(unapprovedDeletions([view, view], `${line}\n${line}`)).toEqual([]);
});

const field = '4300a9a7-c0c1-4cd3-a3b4-8bd70bd72ebd.price';

test.for([
  ['deletes-field', '', 1, `Deletes fieldMetadata ${field}:\n`],
  ['deletes-field', `Deletes fieldMetadata ${field}: unused.`, 0, 'Schema deletions: 1'],
  ['adds-field', '', 0, 'Schema deletions: 0'],
  ['rejected', '', 1, 'Twenty could not plan the change']
] as const)('the command given %s and "%s" exits with %i', async (example) => {
  const [name, description, exitCode, output] = example;
  const run = Bun.spawnSync(['bun', `${import.meta.dirname}/schema-deletions.ts`], {
    stdin: new TextEncoder().encode(JSON.stringify(await fixture(name))),
    env: { ...process.env, DESCRIPTION: description }
  });

  expect(`${run.stdout}${run.stderr}`).toContain(output);
  expect(run.exitCode).toBe(exitCode);
});
