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

test('the menu keeps daily work in front and the rest in the management folder', async () => {
  const folder = await filesWith('navigation-menu-items', /NavigationMenuItemType\.FOLDER/);
  const inFolder = await filesWith(
    'navigation-menu-items',
    /parentUniversalIdentifier: MANAGEMENT_FOLDER_UNIVERSAL_IDENTIFIER/
  );

  expect(folder).toEqual(['management.ts']);
  expect(inFolder.toSorted()).toEqual([
    'action-log.ts',
    'approval.ts',
    'event-template.ts',
    'service-category.ts',
    'zone.ts'
  ]);
});
