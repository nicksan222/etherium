import { expect, test } from 'vite-plus/test';

import { duplicate, graphqlServer, page } from '../__tests__/fakes/graphql-server';
import { opportunityRepository } from './opportunity';

test('reads what an event inherits, and empty fields as missing', async () => {
  const complete = {
    id: 'opportunity-1',
    name: 'Matrimonio Rossi',
    eventDate: '2027-06-13',
    expectedGuests: 95,
    eventType: 'Matrimonio',
    pointOfContactId: 'person-1',
    companyId: 'company-1',
    eventProjectId: 'event-1'
  };
  const { client } = graphqlServer(
    page('opportunities', [complete]),
    page('opportunities', [{ id: 'opportunity-2' }]),
    page('opportunities', [])
  );
  const opportunities = opportunityRepository(client);

  expect(await opportunities.find('opportunity-1')).toEqual(complete);
  expect(await opportunities.find('opportunity-2')).toEqual({
    id: 'opportunity-2',
    name: '',
    eventDate: null,
    expectedGuests: null,
    eventType: '',
    pointOfContactId: null,
    companyId: null,
    eventProjectId: null
  });
  expect(await opportunities.find('opportunity-3')).toBeUndefined();
});

test('opens one request for each email', async () => {
  const { client, requests } = graphqlServer(
    { data: { createOpportunity: { id: 'opportunity-1' } } },
    duplicate,
    page('opportunities', [{ id: 'opportunity-1' }])
  );
  const opportunities = opportunityRepository(client);
  const request = {
    sourceKey: 'message:1:opportunity',
    name: 'Matrimonio a giugno',
    pointOfContactId: 'person-1',
    companyId: null
  };

  expect(await opportunities.createFromEmail(request)).toMatchObject({ created: true });
  expect(await opportunities.createFromEmail(request)).toEqual({
    id: 'opportunity-1',
    created: false
  });
  expect(requests[0]?.variables).toEqual({ v1: { ...request, leadSource: 'EMAIL', stage: 'NEW' } });
});

test('links the event', async () => {
  const { client, requests } = graphqlServer({ data: { updateOpportunity: { id: '1' } } });

  await opportunityRepository(client).linkEvent('opportunity-1', 'event-1');

  expect(requests[0]?.variables).toEqual({
    v1: 'opportunity-1',
    v2: { eventProjectId: 'event-1' }
  });
});
