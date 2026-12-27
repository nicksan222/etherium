import { expect, test } from 'vite-plus/test';

import { duplicate, graphqlServer, page } from '../__tests__/fakes/graphql-server';
import { venueRepository } from './venue';

const villa = {
  name: 'Villa Esempio',
  municipality: 'Bergamo',
  address: 'Via Prova 1',
  sourceUrl: 'https://villa.test/',
  sourceKey: 'web:bergamo:villa-esempio'
};

test('reads every venue and says which cover the zone', async () => {
  const { client } = graphqlServer(
    page('zoneCoverages', [{ venueId: 'venue-1' }]),
    page(
      'venues',
      [
        {
          id: 'venue-1',
          name: 'Villa',
          sourceUrl: { primaryLinkUrl: 'https://villa.test/' },
          sourceKey: 'web:bergamo:villa',
          contactStatus: 'TO_CONTACT'
        }
      ],
      'next'
    ),
    page('venues', [
      { id: 'venue-2', name: null, sourceUrl: null, sourceKey: null, contactStatus: null }
    ])
  );

  expect(await venueRepository(client).findKnown('zone-1')).toEqual([
    {
      id: 'venue-1',
      name: 'Villa',
      website: 'https://villa.test/',
      sourceKey: 'web:bergamo:villa',
      contactStatus: 'TO_CONTACT',
      isInZone: true
    },
    {
      id: 'venue-2',
      name: '',
      website: null,
      sourceKey: null,
      contactStatus: null,
      isInZone: false
    }
  ]);
});

test('creates a venue where the page says it is', async () => {
  const { client, requests } = graphqlServer({ data: { createVenue: { id: 'venue-1' } } });

  expect(await venueRepository(client).create(villa)).toEqual({ id: 'venue-1', created: true });
  expect(requests[0]!.variables).toEqual({
    v1: {
      name: 'Villa Esempio',
      location: { addressStreet1: 'Via Prova 1', addressCity: 'Bergamo' },
      sourceUrl: { primaryLinkUrl: 'https://villa.test/' },
      sourceKey: 'web:bergamo:villa-esempio'
    }
  });
});

test('finds the venue an earlier attempt created', async () => {
  const { client } = graphqlServer(duplicate, page('venues', [{ id: 'venue-1' }]));

  expect(await venueRepository(client).create(villa)).toEqual({ id: 'venue-1', created: false });
});

test('links a venue to a zone once', async () => {
  const { client, requests } = graphqlServer(
    page('zoneCoverages', []),
    { data: { createZoneCoverage: { id: 'coverage-1' } } },
    page('zoneCoverages', [{ venueId: 'venue-1' }])
  );
  const venues = venueRepository(client);

  await venues.coverZone('venue-1', 'zone-1');
  await venues.coverZone('venue-1', 'zone-1');

  expect(requests).toHaveLength(3);
  expect(requests[1]!.variables).toEqual({ v1: { venueId: 'venue-1', zoneId: 'zone-1' } });
});
