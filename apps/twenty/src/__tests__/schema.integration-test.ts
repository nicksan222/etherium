import { readFile } from 'node:fs/promises';

import { sortSchema } from 'scripts/sorted-schema';
import { APPLICATION_UNIVERSAL_IDENTIFIER } from 'src/constants/universal-identifiers';
import { CoreApiClient } from 'twenty-client-sdk/core';
import { MetadataApiClient } from 'twenty-client-sdk/metadata';
import { expect, test } from 'vite-plus/test';

test('the installed app reports that it is healthy', async () => {
  const client = new MetadataApiClient();
  const { findManyApplications } = await client.query({
    findManyApplications: { id: true, universalIdentifier: true }
  });
  const applicationId =
    findManyApplications.find(
      ({ universalIdentifier }) => universalIdentifier === APPLICATION_UNIVERSAL_IDENTIFIER
    )?.id ?? 'not installed';

  const { runApplicationHealthCheck } = await client.mutation({
    runApplicationHealthCheck: { __args: { applicationId }, status: true }
  });

  expect(runApplicationHealthCheck).toMatchObject({ status: 'OK' });
});

test('a note can be created and destroyed', async () => {
  const client = new CoreApiClient();

  const { createNote } = await client.mutation({
    createNote: { __args: { data: { title: 'Integration test note' } }, id: true }
  });

  const id: string = createNote?.id ?? 'not created';

  const { destroyNote } = await client.mutation({
    destroyNote: { __args: { id }, id: true }
  });

  expect(destroyNote?.id).toBe(id);
});

test('the committed schema is the one this app has on the server', async () => {
  const [committed, installed] = await Promise.all(
    [
      '../../schema.graphql',
      '../../node_modules/twenty-client-sdk/dist/core/generated/schema.graphql'
    ].map((path) => readFile(new URL(path, import.meta.url), 'utf8'))
  );

  expect(
    committed === sortSchema(installed!),
    'Run `bun run client:save` and commit apps/twenty/schema.graphql.'
  ).toBe(true);
});
