import { expect, test } from 'vite-plus/test';

import { graphqlServer, page } from '../__tests__/fakes/graphql-server';
import { foundVenueRepository } from './found-venue';
import type { RatedVenue } from './found-venue';

const villa: RatedVenue = {
  name: 'Villa Esempio',
  municipality: 'Bergamo',
  address: 'Via Prova 1',
  description: 'Villa con giardino.',
  sourceUrl: 'https://villa.test/',
  capacity: { people: 180, sourceUrl: 'https://villa.test/sale' },
  isSourceChecked: true,
  rating: 'GOOD',
  recognition: { state: 'NEW', venue: null }
};

test('reads a venue with the zone of its search', async () => {
  const node = {
    id: 'found-1',
    name: 'Villa Esempio',
    municipality: null,
    streetAddress: 'Via Prova 1',
    sourceUrl: { primaryLinkUrl: 'https://villa.test/' },
    state: 'NEW',
    venueSearch: { zoneId: 'zone-1' }
  };
  const { client } = graphqlServer(page('foundVenues', [node]), page('foundVenues', []));
  const foundVenues = foundVenueRepository(client);

  expect(await foundVenues.find('found-1')).toEqual({
    id: 'found-1',
    name: 'Villa Esempio',
    municipality: '',
    address: 'Via Prova 1',
    sourceUrl: 'https://villa.test/',
    state: 'NEW',
    zoneId: 'zone-1'
  });
  expect(await foundVenues.find('found-2')).toBeUndefined();
});

test('knows whether a search already has its list', async () => {
  const { client } = graphqlServer(page('foundVenues', [{ id: 'a' }]), page('foundVenues', []));
  const foundVenues = foundVenueRepository(client);

  expect(await foundVenues.existFor('search-1')).toBe(true);
  expect(await foundVenues.existFor('search-1')).toBe(false);
});

test('saves the whole list at once, with the venue of ours it resembles', async () => {
  const { client, requests } = graphqlServer({ data: { createFoundVenues: [] } });
  const venue = {
    id: 'venue-1',
    name: 'Villa',
    website: null,
    sourceKey: null,
    contactStatus: 'DO_NOT_CONTACT',
    isInZone: true
  };

  await foundVenueRepository(client).createAll('search-1', [
    villa,
    { ...villa, capacity: null, recognition: { state: 'MAYBE_KNOWN', venue } }
  ]);

  expect(requests).toHaveLength(1);
  expect(requests[0]!.variables).toMatchObject({
    v1: [
      {
        name: 'Villa Esempio',
        venueSearchId: 'search-1',
        streetAddress: 'Via Prova 1',
        sourceUrl: { primaryLinkUrl: 'https://villa.test/' },
        capacity: 180,
        capacitySourceUrl: { primaryLinkUrl: 'https://villa.test/sale' },
        rating: 'GOOD',
        state: 'NEW',
        venueId: null
      },
      {
        capacity: null,
        capacitySourceUrl: null,
        state: 'MAYBE_KNOWN',
        venueId: 'venue-1',
        contactStatus: 'DO_NOT_CONTACT'
      }
    ]
  });
});

test('changes the state, and the link only when there is one', async () => {
  const updated = { data: { updateFoundVenue: { id: 'found-1' } } };
  const { client, requests } = graphqlServer(updated, updated);
  const foundVenues = foundVenueRepository(client);

  await foundVenues.setState('found-1', 'DISCARDED');
  await foundVenues.setState('found-1', 'ADDED', { id: 'venue-1', contactStatus: 'TO_CONTACT' });

  expect(requests.map(({ variables }) => variables)).toEqual([
    { v1: 'found-1', v2: { state: 'DISCARDED' } },
    { v1: 'found-1', v2: { state: 'ADDED', venueId: 'venue-1', contactStatus: 'TO_CONTACT' } }
  ]);
});
