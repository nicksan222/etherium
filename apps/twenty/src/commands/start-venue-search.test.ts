import { expect, test } from 'vite-plus/test';

import type { VenueSearch } from '../repositories/venue-search';
import { retryVenueSearch, startVenueSearch } from './start-venue-search';

const now = new Date('2026-12-28T10:00:00Z');

const fresh = '2026-12-28T09:50:00.000Z';

const stale = '2026-12-28T09:00:00.000Z';

const input = { zoneId: 'zone-1', request: ' Villa con giardino ', people: '150', now };

const failed: VenueSearch = {
  id: 'search-1',
  zoneId: 'zone-1',
  zone: { name: 'Bergamo Est', province: 'Bergamo', region: 'Lombardia' },
  request: 'Villa',
  people: null,
  status: 'FAILED',
  startedAt: stale
};

/** A workspace with one zone, which records every write in order. */
function workspace({
  search,
  running = [],
  enqueue = async () => ({ enqueued: true })
}: {
  search?: VenueSearch;
  running?: { id: string; startedAt: string | null }[];
  enqueue?: () => Promise<{ enqueued: boolean }>;
} = {}) {
  const writes: unknown[] = [];

  return {
    writes,
    zones: { findName: async (id: string) => (id === 'zone-1' ? 'Bergamo Est' : undefined) },
    searches: {
      find: async () => search,
      findRunning: async () => running,
      async create(created: object) {
        writes.push({ created });

        return 'search-2';
      },
      async restart(id: string, startedAt: string) {
        writes.push({ restarted: id, startedAt });
      },
      async finish(id: string, outcome: object) {
        writes.push({ finished: id, ...outcome });
      }
    },
    async enqueue(id: string) {
      writes.push({ enqueued: id });

      return enqueue();
    }
  };
}

test('records what to look for, then queues the search', async () => {
  const twenty = workspace();

  expect(await startVenueSearch(input, twenty)).toEqual({ searchId: 'search-2' });
  expect(twenty.writes).toEqual([
    {
      created: {
        name: 'Bergamo Est · 28/12/2026',
        zoneId: 'zone-1',
        request: 'Villa con giardino',
        people: 150,
        startedAt: now.toISOString()
      }
    },
    { enqueued: 'search-2' }
  ]);
});

test('refuses a zone that does not exist', async () => {
  const twenty = workspace();

  await expect(startVenueSearch({ ...input, zoneId: 'zone-2' }, twenty)).rejects.toMatchObject({
    code: 'ZONE_NOT_FOUND'
  });
  expect(twenty.writes).toEqual([]);
});

test('a zone has one search at a time', async () => {
  const twenty = workspace({ running: [{ id: 'search-1', startedAt: fresh }], search: failed });

  await expect(startVenueSearch(input, twenty)).rejects.toMatchObject({ code: 'SEARCH_RUNNING' });
  await expect(retryVenueSearch({ searchId: 'search-1', now }, twenty)).rejects.toMatchObject({
    code: 'SEARCH_RUNNING'
  });
  expect(twenty.writes).toEqual([]);
});

test('a search that stopped halfway does not block the zone', async () => {
  const twenty = workspace({ running: [{ id: 'search-1', startedAt: stale }] });

  await startVenueSearch(input, twenty);

  expect(twenty.writes[0]).toMatchObject({ finished: 'search-1', status: 'FAILED' });
  expect(twenty.writes.at(-1)).toEqual({ enqueued: 'search-2' });
});

test.each([
  ['is refused', async () => ({ enqueued: false })],
  ['breaks', async () => Promise.reject(new Error('queue down'))]
])('a search whose queue %s is marked as failed', async (_, enqueue) => {
  const twenty = workspace({ enqueue });

  await expect(startVenueSearch(input, twenty)).rejects.toMatchObject({
    code: 'SEARCH_NOT_STARTED'
  });
  expect(twenty.writes.at(-1)).toMatchObject({ finished: 'search-2', status: 'FAILED' });
});

test('runs a failed search again', async () => {
  const twenty = workspace({ search: failed });

  await retryVenueSearch({ searchId: 'search-1', now }, twenty);

  expect(twenty.writes).toEqual([
    { restarted: 'search-1', startedAt: now.toISOString() },
    { enqueued: 'search-1' }
  ]);
});

test('runs again neither a finished search nor one that is not there', async () => {
  const retry = (search?: VenueSearch) =>
    retryVenueSearch({ searchId: 'search-1', now }, workspace({ search }));

  await expect(retry({ ...failed, status: 'DONE' })).rejects.toMatchObject({ code: 'SEARCH_DONE' });
  await expect(retry()).rejects.toMatchObject({ code: 'SEARCH_NOT_FOUND' });
});
