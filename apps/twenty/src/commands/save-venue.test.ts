import { expect, test } from 'vite-plus/test';

import type { StoredVenue } from '../repositories/found-venue';
import { saveVenue } from './save-venue';

const villa: StoredVenue = {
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
  zoneId: 'zone-1'
};

/** Records every write in order. */
async function save(found: StoredVenue) {
  const writes: unknown[] = [];
  const record =
    (write: string) =>
    async (...details: unknown[]) => {
      writes.push([write, ...details]);
    };
  const venueId = await saveVenue(found, {
    foundVenues: { setState: record('setState') },
    venues: {
      async create({ sourceKey, email, phone }) {
        writes.push(['create', { sourceKey, email, phone }]);

        return { id: 'venue-1', created: true };
      },
      coverZone: record('coverZone'),
      recordCapacity: record('recordCapacity')
    }
  });

  return { venueId, writes };
}

test('saves the venue, its zone and its capacity before it says so', async () => {
  expect(await save(villa)).toEqual({
    venueId: 'venue-1',
    writes: [
      [
        'create',
        {
          sourceKey: 'web:bergamo:villa-esempio',
          email: 'info@villa.test',
          phone: '035123456'
        }
      ],
      ['coverZone', 'venue-1', 'zone-1'],
      ['recordCapacity', 'venue-1', villa.capacity],
      ['setState', 'found-1', 'ADDED', { id: 'venue-1', contactStatus: 'TO_CONTACT' }]
    ]
  });
});

test('records no capacity when no page states one', async () => {
  const { writes } = await save({ ...villa, capacity: null });

  expect(writes).toHaveLength(3);
});

test('writes nothing without the municipality', async () => {
  expect(await save({ ...villa, municipality: '' })).toEqual({ venueId: undefined, writes: [] });
});
