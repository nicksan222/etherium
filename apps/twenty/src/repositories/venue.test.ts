import { expect, test } from 'vite-plus/test';

import { duplicate, graphqlServer, page } from '../__tests__/fakes/graphql-server';
import { venueRepository } from './venue';

const villa = {
  name: 'Villa Esempio',
  municipality: 'Bergamo',
  address: 'Via Prova 1',
  description: 'Villa con giardino.',
  sourceUrl: 'https://villa.test/',
  sourceKey: 'web:bergamo:villa-esempio',
  email: 'info@villa.test',
  phone: '035123456'
};

test('reads every venue and says which zones they cover', async () => {
  const { client } = graphqlServer(
    page('zoneCoverages', [
      { venueId: 'venue-1', zoneId: 'zone-1' },
      { venueId: 'venue-1', zoneId: 'zone-2' }
    ]),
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

  expect(await venueRepository(client).findKnown()).toEqual([
    {
      id: 'venue-1',
      name: 'Villa',
      website: 'https://villa.test/',
      sourceKey: 'web:bergamo:villa',
      contactStatus: 'TO_CONTACT',
      zoneIds: ['zone-1', 'zone-2']
    },
    {
      id: 'venue-2',
      name: '',
      website: null,
      sourceKey: null,
      contactStatus: null,
      zoneIds: []
    }
  ]);
});

test('creates a venue where the page says it is', async () => {
  const { client, requests } = graphqlServer({ data: { createVenue: { id: 'venue-1' } } });

  expect(await venueRepository(client).create(villa)).toEqual({ id: 'venue-1', created: true });
  expect(requests[0]!.variables).toEqual({
    v1: {
      name: 'Villa Esempio',
      description: 'Villa con giardino.',
      location: { addressStreet1: 'Via Prova 1', addressCity: 'Bergamo' },
      sourceUrl: { primaryLinkUrl: 'https://villa.test/' },
      sourceKey: 'web:bergamo:villa-esempio',
      emails: { primaryEmail: 'info@villa.test' },
      phones: { primaryPhoneNumber: '035123456', primaryPhoneCallingCode: '+39' }
    }
  });
});

test('leaves out the contacts that are missing', async () => {
  const { client, requests } = graphqlServer({ data: { createVenue: { id: 'venue-1' } } });

  await venueRepository(client).create({ ...villa, email: '', phone: '' });

  expect(Object.keys((requests[0]!.variables as { v1: object }).v1)).not.toContain('emails');
  expect(Object.keys((requests[0]!.variables as { v1: object }).v1)).not.toContain('phones');
});

test('finds the venue an earlier attempt created', async () => {
  const { client } = graphqlServer(duplicate, page('venues', [{ id: 'venue-1' }]));

  expect(await venueRepository(client).create(villa)).toEqual({ id: 'venue-1', created: false });
});

test('links a venue to a zone once', async () => {
  const { client, requests } = graphqlServer(
    page('zoneCoverages', []),
    { data: { createZoneCoverage: { id: 'coverage-1' } } },
    page('zoneCoverages', [{ id: 'coverage-1' }])
  );
  const venues = venueRepository(client);

  await venues.coverZone('venue-1', 'zone-1');
  await venues.coverZone('venue-1', 'zone-1');

  expect(requests).toHaveLength(3);
  expect(requests[1]!.variables).toEqual({ v1: { venueId: 'venue-1', zoneId: 'zone-1' } });
});

const capacity = { people: 180, sourceUrl: 'https://villa.test/sale' };

const created = { data: { createSpaceCapacity: { id: 'capacity-1' } } };

test('records the capacity of the whole venue, for a person to verify', async () => {
  const { client, requests } = graphqlServer(
    page('venueSpaces', []),
    { data: { createVenueSpace: { id: 'space-1' } } },
    created
  );

  await venueRepository(client).recordCapacity('venue-1', capacity);

  expect(requests[1]!.variables).toEqual({ v1: { name: 'Intera sede', venueId: 'venue-1' } });
  expect(requests[2]!.variables).toEqual({
    v1: {
      name: 'Intera sede: 180 persone',
      spaceId: 'space-1',
      maxPeople: 180,
      sourceUrl: { primaryLinkUrl: 'https://villa.test/sale' }
    }
  });
});

test('completes a capacity that stopped halfway, and never records it twice', async () => {
  const space = (capacities: object[]) =>
    page('venueSpaces', [{ id: 'space-1', capacities: { edges: capacities } }]);
  const { client, requests } = graphqlServer(
    space([]),
    created,
    space([{ node: { id: 'capacity-1' } }])
  );
  const venues = venueRepository(client);

  await venues.recordCapacity('venue-1', capacity);
  await venues.recordCapacity('venue-1', capacity);

  expect(requests).toHaveLength(3);
  expect(requests[1]!.variables).toMatchObject({ v1: { spaceId: 'space-1' } });
});
