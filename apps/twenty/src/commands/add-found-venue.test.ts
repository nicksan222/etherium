import { expect, test } from 'vite-plus/test';

import { inMemoryActionLog } from '../__tests__/fakes/in-memory-action-log';
import type { KnownVenue } from '../domain/venue-recognition';
import type { StoredVenue } from '../repositories/found-venue';
import { addFoundVenue, discardFoundVenue } from './add-found-venue';

const actor = { kind: 'MEMBER', memberId: 'member-1' } as const;

const villa: StoredVenue = {
  id: 'found-1',
  name: 'Villa Esempio',
  municipality: 'Bergamo',
  address: 'Via Prova 1',
  description: '',
  capacity: null,
  email: '',
  phone: '',
  isSourceChecked: true,
  sourceUrl: 'https://villa.test/',
  state: 'NEW',
  zoneId: 'zone-1'
};

const ours: KnownVenue = {
  id: 'venue-1',
  name: 'Villa Esempio',
  website: null,
  sourceKey: null,
  contactStatus: 'DO_NOT_CONTACT',
  zoneIds: ['zone-1']
};

function workspace(found: StoredVenue | undefined, ...known: KnownVenue[]) {
  const writes: unknown[] = [];

  return {
    writes,
    actionLog: inMemoryActionLog(),
    foundVenues: {
      find: async () => found,
      findNew: async () => [],
      existFor: async () => false,
      createAll: async () => undefined,
      async setState(id: string, state: string, venue?: object) {
        writes.push({ id, state, venue });
      }
    },
    venues: {
      findKnown: async () => known,
      async create({ name, sourceKey }: { name: string; sourceKey: string }) {
        writes.push({ name, sourceKey });

        return { id: 'venue-2', created: true };
      },
      recordCapacity: async () => undefined,
      async coverZone(venueId: string, zoneId: string) {
        writes.push({ venueId, zoneId });
      }
    }
  };
}

type Workspace = ReturnType<typeof workspace>;

const add = (twenty: Workspace, isConfirmed = false) =>
  addFoundVenue({ foundVenueId: 'found-1', isConfirmed, actor }, twenty);

test('adds the venue, its zone and the link between the two records', async () => {
  const twenty = workspace(villa);

  expect(await add(twenty)).toEqual({ venueId: 'venue-2' });
  expect(twenty.writes).toEqual([
    { name: 'Villa Esempio', sourceKey: 'web:bergamo:villa-esempio' },
    { venueId: 'venue-2', zoneId: 'zone-1' },
    { id: 'found-1', state: 'ADDED', venue: { id: 'venue-2', contactStatus: 'TO_CONTACT' } }
  ]);
  expect(twenty.actionLog.entries).toMatchObject([
    { command: 'found-venue.add', actor, status: 'DONE' }
  ]);
});

test('needs the municipality, which tells two venues with one name apart', async () => {
  const twenty = workspace({ ...villa, municipality: '' });

  await expect(add(twenty)).rejects.toMatchObject({ code: 'MUNICIPALITY_MISSING' });
  expect(twenty.writes).toEqual([]);
});

test('never adds a venue we have, even when asked twice', async () => {
  const twenty = workspace(villa, { ...ours, sourceKey: 'web:bergamo:villa-esempio' });

  await expect(add(twenty, true)).rejects.toMatchObject({ code: 'VENUE_KNOWN' });
  expect(twenty.writes).toMatchObject([
    { state: 'KNOWN', venue: { id: 'venue-1', contactStatus: 'DO_NOT_CONTACT' } }
  ]);
});

test('adds a venue that may be ours only once a person says it is another', async () => {
  const twenty = workspace(villa, ours);

  await expect(add(twenty)).rejects.toMatchObject({
    code: 'VENUE_MAYBE_KNOWN',
    message: expect.stringContaining('Villa Esempio')
  });
  expect(twenty.writes).toMatchObject([
    { state: 'MAYBE_KNOWN', venue: { id: 'venue-1', contactStatus: 'DO_NOT_CONTACT' } }
  ]);
  expect(await add(twenty, true)).toEqual({ venueId: 'venue-2' });
});

test.each(['ADDED', 'DISCARDED', 'KNOWN'] as const)(
  'neither adds nor discards a venue that is %s',
  async (state) => {
    const twenty = workspace({ ...villa, state });
    const refusal = { code: 'FOUND_VENUE_CLOSED' };

    await expect(add(twenty)).rejects.toMatchObject(refusal);
    await expect(discardFoundVenue('found-1', twenty.foundVenues)).rejects.toMatchObject(refusal);
    expect(twenty.writes).toEqual([]);
  }
);

test('refuses a venue that is not there', async () => {
  await expect(add(workspace(undefined))).rejects.toMatchObject({ code: 'FOUND_VENUE_NOT_FOUND' });
});

test('discards a venue', async () => {
  const twenty = workspace({ ...villa, state: 'MAYBE_KNOWN' });

  await discardFoundVenue('found-1', twenty.foundVenues);

  expect(twenty.writes).toEqual([{ id: 'found-1', state: 'DISCARDED', venue: undefined }]);
});
