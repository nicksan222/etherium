import { expect, test } from 'vite-plus/test';

import { graphqlServer, page } from '../__tests__/fakes/graphql-server';
import { interactionRepository } from './interaction';

test('reads what an interaction is linked to', async () => {
  const { client } = graphqlServer(
    page('interactions', [
      { venueId: 'venue-1', eventRequest: { venueId: 'venue-1', supplierId: null } }
    ]),
    page('interactions', [{ supplierId: 'supplier-1', eventRequest: null }]),
    page('interactions', [])
  );
  const interactions = interactionRepository(client);

  expect(await interactions.find('interaction-1')).toEqual({
    venueId: 'venue-1',
    supplierId: null,
    eventRequest: { venueId: 'venue-1', supplierId: null }
  });
  expect(await interactions.find('interaction-2')).toEqual({
    venueId: null,
    supplierId: 'supplier-1',
    eventRequest: null
  });
  expect(await interactions.find('missing')).toBeUndefined();
});

test('links an interaction', async () => {
  const { client, requests } = graphqlServer({
    data: { updateInteraction: { id: 'interaction-1' } }
  });
  const links = { venueId: 'venue-1', supplierId: null };

  await interactionRepository(client).link('interaction-1', links);

  expect(requests[0]?.variables).toMatchObject({ v1: 'interaction-1', v2: links });
});
