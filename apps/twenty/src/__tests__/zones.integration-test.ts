import { CoreApiClient } from 'twenty-client-sdk/core';
import { beforeAll, expect, test } from 'vite-plus/test';

import { addItalianZones } from '../commands/add-italian-zones';
import { zoneRepository } from '../repositories/zone';

const client = new CoreApiClient();

beforeAll(async () => {
  await addItalianZones(zoneRepository());
});

const findZones = async (provinceCode: string) => {
  const { zones } = await client.query({
    zones: {
      __args: {
        filter: { provinceCode: { eq: provinceCode } },
        orderBy: [{ name: 'AscNullsLast' }]
      },
      edges: { node: { id: true, name: true } }
    }
  });

  return zones!.edges.map(({ node }) => node);
};

test('the workspace gets four zones for each province, once', async () => {
  expect(await addItalianZones(zoneRepository())).toEqual({ added: 0 });

  const { zones } = await client.query({
    zones: { __args: { filter: { sourceKey: { like: 'IT-%' } } }, totalCount: true }
  });

  expect(zones?.totalCount).toBe(440);
  expect((await findZones('CO')).map(({ name }) => name)).toEqual([
    'Como Est',
    'Como Nord',
    'Como Ovest',
    'Como Sud'
  ]);
});

test('a person and a venue can cover several zones', async () => {
  const [east, north] = await findZones('BG');
  const { createPerson, createVenue } = await client.mutation({
    createPerson: {
      __args: { data: { name: { firstName: 'Ada', lastName: 'Esempio' } } },
      id: true
    },
    createVenue: { __args: { data: { name: 'Villa di zona (esempio)' } }, id: true }
  });
  const zoneIds = [east!.id, north!.id];

  await client.mutation({
    createZoneCoverages: {
      __args: {
        data: zoneIds.flatMap((zoneId) => [
          { zoneId, personId: createPerson!.id },
          { zoneId, venueId: createVenue!.id }
        ])
      },
      id: true
    }
  });

  const { zoneCoverages } = await client.query({
    zoneCoverages: {
      __args: { filter: { zoneId: { in: zoneIds } } },
      edges: { node: { zoneId: true, personId: true, venueId: true } }
    }
  });
  const covered = zoneCoverages!.edges.map(({ node }) => node);

  for (const zoneId of zoneIds) {
    expect(covered).toContainEqual({ zoneId, personId: createPerson!.id, venueId: null });
    expect(covered).toContainEqual({ zoneId, personId: null, venueId: createVenue!.id });
  }
});
