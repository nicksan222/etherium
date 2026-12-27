import { readdir, readFile } from 'node:fs/promises';

import { expect, test } from 'vite-plus/test';

/** The files of a folder of entities whose source matches. */
async function filesWith(folder: string, pattern: RegExp): Promise<string[]> {
  const url = new URL(`../${folder}/`, import.meta.url);
  const files = await readdir(url);
  const sources = await Promise.all(files.map((file) => readFile(new URL(file, url), 'utf8')));

  return files.filter((_, index) => pattern.test(sources[index]!));
}

test('no command can be started by an AI tool or by a workflow', async () => {
  expect(await filesWith('logic-functions', /httpRouteTriggerSettings/)).toContain('approve.ts');
  expect(
    await filesWith('logic-functions', /toolTriggerSettings|workflowActionTriggerSettings/)
  ).toEqual([]);
});

test('a table on a record page shows only what belongs to that record', async () => {
  // Without the filter Twenty shows the records of every event, offer or venue.
  expect(await filesWith('views', /isCurrentRecordSelected: true/)).toEqual(
    await filesWith('views', /TABLE_WIDGET/)
  );
});

test('a new amount is in euros, the only currency we calculate with', async () => {
  const folders = ['objects', 'fields'];

  for (const folder of folders) {
    const amounts = await filesWith(folder, /FieldType\.CURRENCY/);

    expect(amounts).not.toEqual([]);
    expect(await filesWith(folder, /currencyCode: "'EUR'"/)).toEqual(amounts);
  }
});

test('every object is in the menu, inside a folder', async () => {
  const folders = await filesWith('navigation-menu-items', /NavigationMenuItemType\.FOLDER/);
  const inFolder = await filesWith(
    'navigation-menu-items',
    /parentUniversalIdentifier: \w+_FOLDER_UNIVERSAL_IDENTIFIER,\s+type: NavigationMenuItemType\.OBJECT/
  );

  expect(folders).not.toEqual([]);
  expect(inFolder.toSorted()).toEqual((await filesWith('objects', /defineObject/)).toSorted());
});

test('every object in the menu opens a table of its own', async () => {
  const tables = await filesWith('views', /type: 'TABLE',/);
  const objects = await filesWith('objects', /defineObject/);

  // The menu also opens lists of Twenty's own objects, such as the people who signed up.
  const lists = await filesWith('navigation-menu-items', /NavigationMenuItemType\.VIEW/);

  expect(tables).toHaveLength(objects.length + lists.length);
  expect(tables).toEqual(expect.arrayContaining(lists));
});

test('only the sign-up of the public site needs no login', async () => {
  expect(await filesWith('logic-functions', /isAuthRequired: false/)).toEqual([
    'request-invitation.ts'
  ]);
});
