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
  contacts: { email: 'info@villa.test', phone: '', sourceUrl: 'https://villa.test/contatti' },
  zoneId: 'zone-2',
  isSourceChecked: true,
  rating: 'GOOD',
  recognition: { state: 'NEW', venue: null }
};

const node = {
  id: 'found-1',
  name: 'Villa Esempio',
  municipality: 'Bergamo',
  streetAddress: 'Via Prova 1',
  description: 'Villa con giardino.',
  sourceUrl: { primaryLinkUrl: 'https://villa.test/' },
  capacity: 180,
  capacitySourceUrl: { primaryLinkUrl: 'https://villa.test/sale' },
  email: 'info@villa.test',
  phone: '035123456',
  isSourceChecked: true,
  state: 'NEW',
  zoneId: 'zone-2',
  venueSearch: { zoneId: 'zone-1' }
};

const stored = {
  id: 'found-1',
  name: 'Villa Esempio',
  municipality: 'Bergamo',
  address: 'Via Prova 1',
  description: 'Villa con giardino.',
  sourceUrl: 'https://villa.test/',
  capacity: { people: 180, sourceUrl: 'https://villa.test/sale' },
  email: 'info@villa.test',
  phone: '035123456',
  isSourceChecked: true,
  state: 'NEW',
  zoneId: 'zone-2'
};

test('reads a venue with its own zone', async () => {
  const { client } = graphqlServer(page('foundVenues', [node]), page('foundVenues', []));
  const foundVenues = foundVenueRepository(client);

  expect(await foundVenues.find('found-1')).toEqual(stored);
  expect(await foundVenues.find('found-2')).toBeUndefined();
});

test('reads the new venues of a search, with its zone when they have none', async () => {
  const empty = { id: 'found-2', state: 'NEW', venueSearch: { zoneId: 'zone-1' } };
  const { client, requests } = graphqlServer(
    page('foundVenues', [node, empty, { ...node, zoneId: null, venueSearch: null }])
  );

  expect(await foundVenueRepository(client).findNew('search-1')).toEqual([
    stored,
    {
      id: 'found-2',
      name: '',
      municipality: '',
      address: '',
      description: '',
      sourceUrl: '',
      capacity: null,
      email: '',
      phone: '',
      isSourceChecked: false,
      state: 'NEW',
      zoneId: 'zone-1'
    }
  ]);
  expect(requests[0]!.variables).toEqual({
    v1: { venueSearchId: { eq: 'search-1' }, state: { eq: 'NEW' } }
  });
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
    zoneIds: ['zone-1']
  };

  await foundVenueRepository(client).createAll('search-1', [
    villa,
    { ...villa, capacity: null, contacts: null, recognition: { state: 'MAYBE_KNOWN', venue } }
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
        email: 'info@villa.test',
        phone: '',
        contactSourceUrl: { primaryLinkUrl: 'https://villa.test/contatti' },
        zoneId: 'zone-2',
        rating: 'GOOD',
        state: 'NEW',
        venueId: null
      },
      {
        capacity: null,
        capacitySourceUrl: null,
        contactSourceUrl: null,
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
