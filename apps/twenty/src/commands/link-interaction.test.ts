import { expect, test } from 'vite-plus/test';

import type { InteractionLinks } from '../repositories/interaction';
import { linkInteraction } from './link-interaction';

const empty: InteractionLinks = { venueId: null, supplierId: null, eventRequest: null };

/** Runs the command on one interaction and returns what it wrote, if anything. */
async function link(stored: InteractionLinks | undefined) {
  const written: unknown[] = [];

  await linkInteraction('interaction-1', {
    find: async () => stored,
    async link(id, links) {
      written.push({ id, ...links });
    }
  });

  return written;
}

test('takes the venue or the supplier from the request', async () => {
  expect(await link({ ...empty, eventRequest: { venueId: 'venue-1', supplierId: null } })).toEqual([
    { id: 'interaction-1', venueId: 'venue-1', supplierId: null }
  ]);
  expect(
    await link({ ...empty, eventRequest: { venueId: null, supplierId: 'supplier-1' } })
  ).toEqual([{ id: 'interaction-1', venueId: null, supplierId: 'supplier-1' }]);
});

test('keeps what a person already chose', async () => {
  expect(
    await link({
      venueId: 'venue-2',
      supplierId: null,
      eventRequest: { venueId: 'venue-1', supplierId: null }
    })
  ).toEqual([]);
});

test('writes nothing when there is nothing to add', async () => {
  expect(await link(undefined)).toEqual([]);
  expect(await link(empty)).toEqual([]);
  expect(await link({ ...empty, eventRequest: { venueId: null, supplierId: null } })).toEqual([]);
});
