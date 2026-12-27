import { CoreApiClient } from 'twenty-client-sdk/core';
import { beforeAll, expect, test, vi } from 'vite-plus/test';

import { saveVenue } from '../commands/save-venue';
import { foundVenueRepository } from '../repositories/found-venue';
import type { RatedVenue } from '../repositories/found-venue';
import { venueRepository } from '../repositories/venue';
import { venueSearchRepository } from '../repositories/venue-search';
import { callRoute, signIn } from './people';
import { testServer } from './server';

const client = new CoreApiClient();

const searches = venueSearchRepository();

const foundVenues = foundVenueRepository();

let member: string;

beforeAll(async () => {
  member = await signIn('tim');
});

const createZone = async () => {
  const { createZone: zone } = await client.mutation({
    createZone: {
      __args: { data: { name: 'Zona di prova', province: 'Bergamo', region: 'Lombardia' } },
      id: true
    }
  });

  return zone!.id;
};

/** A venue as a search saves it, with a name no other test uses. */
const villa = (name: string): Omit<RatedVenue, 'zoneId'> => ({
  name,
  municipality: 'Bergamo',
  address: 'Via Prova 1',
  description: 'Villa con giardino.',
  sourceUrl: `https://${crypto.randomUUID()}.example/`,
  capacity: { people: 180, sourceUrl: 'https://villa.example/sale' },
  contacts: {
    email: 'info@villa.example',
    phone: '0351234567',
    sourceUrl: 'https://villa.example/contatti'
  },
  isSourceChecked: true,
  rating: 'TO_CHECK',
  recognition: { state: 'NEW', venue: null }
});

/** Saves a search with one venue in a new zone. */
async function saveFound(venue: Omit<RatedVenue, 'zoneId'>) {
  const zoneId = await createZone();
  const searchId = await searches.create({
    name: 'Ricerca di prova',
    zoneId,
    request: 'Villa con giardino',
    people: null,
    startedAt: new Date().toISOString()
  });

  await foundVenues.createAll(searchId, [{ ...venue, zoneId }]);
  await searches.finish(searchId, { status: 'DONE', note: '' });

  const { foundVenues: saved } = await client.query({
    foundVenues: {
      __args: { filter: { venueSearchId: { eq: searchId } } },
      edges: { node: { id: true } }
    }
  });

  return { zoneId, recordId: saved!.edges[0]!.node.id };
}

const add = (recordId: string, isConfirmed = false) =>
  callRoute('add-found-venue', { recordId, isConfirmed }, member);

test('only a person starts a search', async () => {
  const body = { recordId: await createZone(), request: 'Villa', people: '' };

  expect(await callRoute('start-venue-search', body)).toMatchObject({ status: 403 });
  expect(await callRoute('start-venue-search', body, testServer.apiKey)).toMatchObject({
    status: 403
  });
});

test('a search runs on its own, and says so when no AI model can answer', async () => {
  const body = { recordId: await createZone(), request: 'Villa con giardino', people: '150' };
  const started = await callRoute('start-venue-search', body, member);

  expect(started).toMatchObject({ status: 200, body: { searchId: expect.any(String) } });

  const { searchId } = started.body!;

  // The test server has no key for any model, so the agent cannot run.
  await vi.waitFor(
    async () => expect(await searches.find(searchId)).toMatchObject({ status: 'FAILED' }),
    { timeout: 60_000, interval: 500 }
  );
  expect(await callRoute('retry-venue-search', { recordId: searchId }, member)).toMatchObject({
    status: 200
  });
});

test('saving a venue again completes it and duplicates nothing', async () => {
  const { recordId } = await saveFound(villa(`Villa ${crypto.randomUUID()}`));
  const found = (await foundVenues.find(recordId))!;
  const venues = venueRepository();
  const first = await saveVenue(found, { foundVenues, venues });

  expect(await saveVenue(found, { foundVenues, venues })).toBe(first);

  const { venueSpaces, zoneCoverages } = await client.query({
    venueSpaces: { __args: { filter: { venueId: { eq: first } } }, totalCount: true },
    zoneCoverages: { __args: { filter: { venueId: { eq: first } } }, totalCount: true }
  });

  expect([venueSpaces?.totalCount, zoneCoverages?.totalCount]).toEqual([1, 1]);
});

test('a found venue becomes ours once, in the zone of its search', async () => {
  const venue = villa(`Villa ${crypto.randomUUID()}`);
  const { zoneId, recordId } = await saveFound(venue);
  const { status, body } = await add(recordId);

  expect(status).toBe(200);

  const { venues } = await client.query({
    venues: {
      __args: { filter: { id: { eq: body!.venueId } } },
      edges: {
        node: {
          name: true,
          contactStatus: true,
          location: { addressCity: true },
          description: true,
          emails: { primaryEmail: true },
          phones: { primaryPhoneNumber: true, primaryPhoneCallingCode: true },
          zones: { edges: { node: { zoneId: true } } }
        }
      }
    }
  });

  expect(venues?.edges[0]?.node).toMatchObject({
    name: venue.name,
    contactStatus: 'TO_CONTACT',
    location: { addressCity: 'Bergamo' },
    description: 'Villa con giardino.',
    emails: { primaryEmail: 'info@villa.example' },
    phones: { primaryPhoneNumber: '0351234567', primaryPhoneCallingCode: '+39' },
    zones: { edges: [{ node: { zoneId } }] }
  });

  const { spaceCapacities } = await client.query({
    spaceCapacities: {
      __args: { filter: { space: { venueId: { eq: body!.venueId } } } },
      edges: { node: { maxPeople: true, verifiedAt: true, space: { name: true } } }
    }
  });

  expect(spaceCapacities?.edges).toEqual([
    { node: { maxPeople: 180, verifiedAt: null, space: { name: 'Intera sede' } } }
  ]);
  expect(await add(recordId)).toMatchObject({ status: 422, body: { code: 'FOUND_VENUE_CLOSED' } });

  // Another search finds the same venue.
  const again = await saveFound(venue);

  expect(await add(again.recordId, true)).toMatchObject({
    status: 422,
    body: { code: 'VENUE_KNOWN' }
  });
  expect(await foundVenues.find(again.recordId)).toMatchObject({ state: 'KNOWN' });
});

test('another venue with a name we know does not inherit its contact status', async () => {
  const venue = villa(`Villa ${crypto.randomUUID()}`);
  const { createVenue: ours } = await client.mutation({
    createVenue: {
      __args: { data: { name: venue.name, contactStatus: 'DO_NOT_CONTACT' } },
      id: true
    }
  });
  const { zoneId, recordId } = await saveFound(venue);

  await client.mutation({
    createZoneCoverage: { __args: { data: { zoneId, venueId: ours!.id } }, id: true }
  });

  const readStatus = async () => {
    const { foundVenues: found } = await client.query({
      foundVenues: {
        __args: { filter: { id: { eq: recordId } } },
        edges: { node: { state: true, contactStatus: true } }
      }
    });

    return found?.edges[0]?.node;
  };

  expect(await add(recordId)).toMatchObject({ body: { code: 'VENUE_MAYBE_KNOWN' } });
  expect(await readStatus()).toEqual({ state: 'MAYBE_KNOWN', contactStatus: 'DO_NOT_CONTACT' });
  expect(await add(recordId, true)).toMatchObject({ status: 200 });
  expect(await readStatus()).toEqual({ state: 'ADDED', contactStatus: 'TO_CONTACT' });
});

test('a venue in the trash is still one we know', async () => {
  const venue = villa(`Villa ${crypto.randomUUID()}`);
  const first = await saveFound(venue);
  const { body } = await add(first.recordId);

  await client.mutation({ deleteVenue: { __args: { id: body!.venueId }, id: true } });

  const again = await saveFound(venue);

  expect(await add(again.recordId)).toMatchObject({ body: { code: 'VENUE_KNOWN' } });
});

test('a discarded venue stays out', async () => {
  const { recordId } = await saveFound(villa(`Villa ${crypto.randomUUID()}`));

  expect(await callRoute('discard-found-venue', { recordId }, member)).toMatchObject({
    status: 200
  });
  expect(await add(recordId)).toMatchObject({ body: { code: 'FOUND_VENUE_CLOSED' } });
});
