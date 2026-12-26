import { expect, test } from 'vite-plus/test';

import { graphqlServer, page } from '../__tests__/fakes/graphql-server';
import { personRepository } from './person';

const person = (id: string, primaryEmail: string) => ({ id, emails: { primaryEmail } });

test('finds a person by address, whatever the capitals', async () => {
  const { client } = graphqlServer(
    page('people', [
      // The server reads `_` as "any character".
      person('person-1', 'giulia-rossi@example.com'),
      { ...person('person-2', 'giulia_rossi@example.com'), companyId: 'company-1' }
    ]),
    page('people', [])
  );
  const people = personRepository(client);

  expect(await people.findByEmail('Giulia_Rossi@Example.com')).toEqual({
    id: 'person-2',
    companyId: 'company-1'
  });
  expect(await people.findByEmail('altra@example.com')).toBeUndefined();
});

test.each([
  ['Giulia Maria Rossi', { firstName: 'Giulia', lastName: 'Maria Rossi' }],
  ['', { firstName: '', lastName: '' }]
])('creates a person named "%s"', async (name, expected) => {
  const { client, requests } = graphqlServer({ data: { createPerson: { id: 'person-1' } } });

  expect(await personRepository(client).create({ email: ' giulia@example.com', name })).toBe(
    'person-1'
  );
  expect(requests[0]?.variables).toEqual({
    v1: { name: expected, emails: { primaryEmail: 'giulia@example.com' } }
  });
});
