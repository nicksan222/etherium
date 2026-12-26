import { expect, test } from 'vite-plus/test';

import { duplicate, graphqlServer, page } from '../__tests__/fakes/graphql-server';
import { eventRepository } from './event';

const event = {
  sourceKey: 'sent-offer:1:event',
  name: 'Matrimonio Rossi',
  eventDate: '2027-06-13',
  expectedGuests: 95,
  eventType: 'Matrimonio'
};

test('reads an event, with or without its date', async () => {
  const { client } = graphqlServer(
    page('eventProjects', [{ id: 'event-1', name: 'Festa', eventDate: '2027-06-13' }]),
    page('eventProjects', [{ id: 'event-2' }]),
    page('eventProjects', [])
  );
  const events = eventRepository(client);

  expect(await events.find('event-1')).toEqual({
    id: 'event-1',
    name: 'Festa',
    eventDate: '2027-06-13'
  });
  expect(await events.findBySourceKey('key-2')).toEqual({
    id: 'event-2',
    name: '',
    eventDate: null
  });
  expect(await events.find('event-3')).toBeUndefined();
});

test('creates a confirmed event once', async () => {
  const { client, requests } = graphqlServer(
    { data: { createEventProject: { id: 'event-1' } } },
    duplicate,
    page('eventProjects', [{ id: 'event-1' }])
  );
  const events = eventRepository(client);

  expect(await events.create(event)).toEqual({ id: 'event-1', created: true });
  expect(await events.create(event)).toEqual({ id: 'event-1', created: false });
  expect(requests[0]?.variables).toEqual({ v1: { ...event, status: 'CONFIRMED' } });
});

test('moves the event', async () => {
  const { client, requests } = graphqlServer({ data: { updateEventProject: { id: 'event-1' } } });

  await eventRepository(client).setDate('event-1', '2027-06-20');

  expect(requests[0]?.variables).toEqual({ v1: 'event-1', v2: { eventDate: '2027-06-20' } });
});

test('adds the client once, without writing their name', async () => {
  const { client, requests } = graphqlServer(
    page('eventRoles', []),
    { data: { createEventRole: { id: 'role-1' } } },
    page('eventRoles', [{ id: 'role-1' }])
  );
  const events = eventRepository(client);
  const person = { personId: 'person-1', companyId: null };

  await events.setClient('event-1', person);
  await events.setClient('event-1', person);

  expect(requests).toHaveLength(3);
  expect(requests[1]?.variables).toEqual({
    v1: { ...person, name: 'Committente', part: 'CLIENT', eventProjectId: 'event-1' }
  });
});
