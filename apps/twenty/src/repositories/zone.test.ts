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

test('reads the name of a zone, also when it is empty', async () => {
  const { client } = graphqlServer(
    page('zones', [{ name: 'Bergamo Est' }]),
    page('zones', [{ name: null }]),
    page('zones', [])
  );
  const zones = zoneRepository(client);

  expect(await zones.findName('zone-1')).toBe('Bergamo Est');
  expect(await zones.findName('zone-2')).toBe('');
  expect(await zones.findName('zone-3')).toBeUndefined();
});

test('finds zones by the key they were added with', async () => {
  const { client } = graphqlServer(page('zones', [{ id: 'zone-1', sourceKey: 'IT-BG-E' }]));

  expect(await zoneRepository(client).findByKeys(['IT-BG-E', 'IT-BG-N'])).toEqual(
    new Map([['IT-BG-E', 'zone-1']])
  );
});
