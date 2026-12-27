import { CoreApiClient } from 'twenty-client-sdk/core';
import { expect, test, vi } from 'vite-plus/test';

const client = new CoreApiClient();

const createVenue = async (name: string) => {
  const { createVenue: venue } = await client.mutation({
    createVenue: { __args: { data: { name } }, id: true, contactStatus: true }
  });

  return venue!;
};

const createEvent = async (name: string) => {
  const { createEventProject } = await client.mutation({
    createEventProject: { __args: { data: { name } }, id: true }
  });

  return createEventProject!.id;
};

/** A category and a supplier of it, both as the people who use the app would write them. */
const createSupplier = async (name: string, category: string) => {
  const { createServiceCategory } = await client.mutation({
    createServiceCategory: { __args: { data: { name: category } }, id: true }
  });
  const { createSupplier: supplier } = await client.mutation({
    createSupplier: {
      __args: { data: { name, categoryId: createServiceCategory!.id } },
      id: true
    }
  });

  return supplier!.id;
};

type NewRequest = {
  name: string;
  eventProjectId: string;
  venueId?: string;
  supplierId?: string;
  hostVenueId?: string;
  status?: 'CONFIRMED';
  rating?: 'RATING_4';
  toImprove?: string;
};

const createRequest = async (data: NewRequest) => {
  const { createEventRequest } = await client.mutation({
    createEventRequest: { __args: { data }, id: true, status: true }
  });

  return createEventRequest!;
};

test('a venue nobody wrote to starts from the first state, for us and for an event', async () => {
  const [venue, eventProjectId] = await Promise.all([
    createVenue('Cascina Aurora (esempio)'),
    createEvent('Festa (esempio)')
  ]);

  expect(venue.contactStatus).toBe('TO_CONTACT');
  expect(
    await createRequest({ name: 'Cascina Aurora', eventProjectId, venueId: venue.id })
  ).toMatchObject({ status: 'TO_ASK' });
});

test('an event asks a venue once, and other events can ask it too', async () => {
  const { id: venueId } = await createVenue('Villa unica (esempio)');
  const [first, second] = await Promise.all([createEvent('Primo'), createEvent('Secondo')]);

  await createRequest({ name: 'Villa', eventProjectId: first, venueId });
  await createRequest({ name: 'Villa', eventProjectId: second, venueId });

  await expect(
    createRequest({ name: 'Villa di nuovo', eventProjectId: first, venueId })
  ).rejects.toThrow('duplicate');
});

test('a venue remembers who worked there and what to do better', async () => {
  const [eventProjectId, { id: hostVenueId }, supplierId] = await Promise.all([
    createEvent('Cena (esempio)'),
    createVenue('Villa con storia (esempio)'),
    createSupplier('Cucina Bini (esempio)', 'Catering cena')
  ]);

  await createRequest({
    name: 'Cena',
    eventProjectId,
    supplierId,
    hostVenueId,
    status: 'CONFIRMED',
    rating: 'RATING_4',
    toImprove: 'Servire il primo più caldo.'
  });

  const { venues } = await client.query({
    venues: {
      __args: { filter: { id: { eq: hostVenueId } } },
      edges: {
        node: {
          hostedRequests: {
            edges: {
              node: { rating: true, toImprove: true, supplier: { category: { name: true } } }
            }
          }
        }
      }
    }
  });

  expect(venues?.edges[0]?.node.hostedRequests?.edges).toEqual([
    {
      node: {
        rating: 'RATING_4',
        toImprove: 'Servire il primo più caldo.',
        supplier: { category: { name: 'Catering cena' } }
      }
    }
  ]);
});

test('an interaction about a request also appears on its venue', async () => {
  const [eventProjectId, { id: venueId }] = await Promise.all([
    createEvent('Con interazione (esempio)'),
    createVenue('Villa contattata (esempio)')
  ]);
  const { id: eventRequestId } = await createRequest({ name: 'Villa', eventProjectId, venueId });
  const { createInteraction } = await client.mutation({
    createInteraction: {
      __args: { data: { name: 'Prima email', channel: 'EMAIL', eventRequestId } },
      id: true
    }
  });

  // Twenty runs the function that links them after it answers.
  await vi.waitFor(
    async () => {
      const { interactions } = await client.query({
        interactions: {
          __args: { filter: { venueId: { eq: venueId } } },
          edges: { node: { id: true } }
        }
      });

      expect(interactions?.edges).toEqual([{ node: { id: createInteraction!.id } }]);
    },
    { timeout: 20_000, interval: 500 }
  );
});

test('the same message is recorded once', async () => {
  const sourceKey = `email:${crypto.randomUUID()}`;
  const record = () =>
    client.mutation({
      createInteraction: { __args: { data: { name: 'Risposta', sourceKey } }, id: true }
    });

  await record();
  await expect(record()).rejects.toThrow('duplicate');
});
