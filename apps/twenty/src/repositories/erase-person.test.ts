import { expect, test } from 'vite-plus/test';

import { graphqlServer, page } from '../__tests__/fakes/graphql-server';
import { eraseRepository } from './erase-person';

test('looks for the person in the trash too', async () => {
  const { client, requests } = graphqlServer(page('people', [{ id: '1' }]), page('people', []));
  const people = eraseRepository(client);

  expect(await people.exists('person-1')).toBe(true);
  expect(await people.exists('person-2')).toBe(false);
  expect(requests[0]?.variables).toMatchObject({ v1: { or: { length: 2 } } });
});

test('destroys the person instead of moving them to the trash', async () => {
  const { client, requests } = graphqlServer({ data: { destroyPerson: { id: 'person-1' } } });

  await eraseRepository(client).destroy('person-1');

  expect(requests[0]).toMatchObject({
    query: expect.stringContaining('destroyPerson'),
    variables: { v1: 'person-1' }
  });
});
