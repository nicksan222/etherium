import { expect, test } from 'vite-plus/test';

import { graphqlServer, page } from '../__tests__/fakes/graphql-server';
import { venueSearchRepository } from './venue-search';

const zone = { id: 'zone-1', name: 'Bergamo Est', province: 'Bergamo', region: null };

const node = {
  id: 'search-1',
  request: 'Villa',
  people: 150,
  status: 'RUNNING',
  startedAt: null,
  zone
};

test('reads a search with its zone', async () => {
  const { client } = graphqlServer(page('venueSearches', [node]));

  expect(await venueSearchRepository(client).find('search-1')).toEqual({
    id: 'search-1',
    zoneId: 'zone-1',
    zone: { name: 'Bergamo Est', province: 'Bergamo', region: '' },
    request: 'Villa',
    people: 150,
    status: 'RUNNING',
    startedAt: null
  });
});

test('there is no search without its zone', async () => {
  const { client } = graphqlServer(
    page('venueSearches', []),
    page('venueSearches', [{ ...node, zone: null }])
  );
  const searches = venueSearchRepository(client);

  expect(await searches.find('search-1')).toBeUndefined();
  expect(await searches.find('search-1')).toBeUndefined();
});

test('reads the searches that are running in a zone', async () => {
  const { client, requests } = graphqlServer(page('venueSearches', [node]));

  expect(await venueSearchRepository(client).findRunning('zone-1')).toEqual([
    { id: 'search-1', startedAt: null }
  ]);
  expect(requests[0]!.variables).toEqual({
    v1: { zoneId: { eq: 'zone-1' }, status: { eq: 'RUNNING' } }
  });
});

test('creates, restarts and finishes a search', async () => {
  const updated = { data: { updateVenueSearch: { id: 'search-1' } } };
  const { client, requests } = graphqlServer(
    { data: { createVenueSearch: { id: 'search-1' } } },
    updated,
    updated
  );
  const searches = venueSearchRepository(client);
  const search = {
    name: 'Bergamo',
    zoneId: 'zone-1',
    request: 'Villa',
    people: null,
    startedAt: 'a'
  };

  expect(await searches.create(search)).toBe('search-1');
  await searches.restart('search-1', 'b');
  await searches.finish('search-1', { status: 'FAILED', note: 'Riprova.' });

  expect(requests.map(({ variables }) => Object.values(variables as object).at(-1))).toEqual([
    { ...search, status: 'RUNNING' },
    { status: 'RUNNING', note: '', startedAt: 'b' },
    { status: 'FAILED', note: 'Riprova.' }
  ]);
});
