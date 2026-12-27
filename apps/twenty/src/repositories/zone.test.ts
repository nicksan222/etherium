import { expect, test } from 'vite-plus/test';

import { graphqlServer, page } from '../__tests__/fakes/graphql-server';
import { italianZones } from '../domain/italian-zones';
import { zoneRepository } from './zone';

test('reads the keys of every page, without the zones people added', async () => {
  const { client } = graphqlServer(
    page('zones', [{ sourceKey: 'IT-CO-N' }, { sourceKey: null }], 'next'),
    page('zones', [{ sourceKey: 'IT-CO-S' }])
  );

  expect(await zoneRepository(client).findSourceKeys()).toEqual(['IT-CO-N', 'IT-CO-S']);
});

test('creates as many zones at once as Twenty accepts', async () => {
  const created = { data: { createZones: [] } };
  const { client, requests } = graphqlServer(created, created, created);

  await zoneRepository(client).create([...italianZones]);

  expect(requests.map(({ variables }) => (variables as { v1: unknown[] }).v1.length)).toEqual([
    200, 200, 40
  ]);
});
