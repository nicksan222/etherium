import { expect, test } from 'vite-plus/test';

import { graphqlServer, page } from '../__tests__/fakes/graphql-server';
import { invitationRepository } from './invitation';

const requestedAt = new Date('2026-12-27T16:00:00Z');

test('finds a person by address, trash included', async () => {
  const { client, requests } = graphqlServer(
    page('people', [
      { id: 'person-1', emails: { primaryEmail: 'giulia-rossi@example.com' } },
      {
        id: 'person-2',
        emails: { primaryEmail: 'Giulia_Rossi@example.com' },
        invitationRequestedAt: requestedAt.toISOString(),
        deletedAt: '2026-12-28T10:00:00Z'
      }
    ]),
    page('people', [{ id: 'person-3', emails: { primaryEmail: 'ada@example.com' } }]),
    page('people', [])
  );
  const invitations = invitationRepository(client);

  expect(await invitations.findByEmail('giulia_rossi@example.com')).toMatchObject({
    id: 'person-2',
    requestedAt,
    inTrash: true
  });
  expect(await invitations.findByEmail('ada@example.com')).toMatchObject({
    id: 'person-3',
    requestedAt: null,
    inTrash: false
  });
  expect(await invitations.findByEmail('altra@example.com')).toBeUndefined();
  expect(JSON.stringify(requests[0]?.variables)).toContain('NOT_NULL');
});

test('creates, marks and restores a person', async () => {
  const { client, requests } = graphqlServer(
    { data: { createPerson: { id: 'person-1' } } },
    { data: { updatePerson: { id: 'person-1' } } },
    { data: { restorePerson: { id: 'person-1' } } }
  );
  const invitations = invitationRepository(client);
  const invitationRequestedAt = requestedAt.toISOString();

  expect(await invitations.create('ada@example.com', requestedAt)).toBe('person-1');
  await invitations.invite('person-1', requestedAt);
  await invitations.restore('person-1');

  expect(requests.map(({ variables }) => variables)).toEqual([
    { v1: { emails: { primaryEmail: 'ada@example.com' }, invitationRequestedAt } },
    { v1: 'person-1', v2: { invitationRequestedAt } },
    { v1: 'person-1' }
  ]);
});
