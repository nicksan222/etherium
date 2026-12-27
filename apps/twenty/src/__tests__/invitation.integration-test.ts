import { CoreApiClient } from 'twenty-client-sdk/core';
import { expect, test } from 'vite-plus/test';

import { testServer } from './server';

const client = new CoreApiClient();

/** Sends the form of the public site, as a browser on another address would. */
const signUp = (fields: Record<string, string>) =>
  fetch(`${testServer.apiUrl}/s/request-invitation`, {
    method: 'POST',
    headers: { origin: 'https://landing.example' },
    body: new URLSearchParams(fields)
  });

const findPeople = async (email: string) => {
  const { people } = await client.query({
    people: {
      __args: { filter: { emails: { primaryEmail: { ilike: email } } } },
      edges: { node: { id: true, invitationRequestedAt: true } }
    }
  });

  return people!.edges.map(({ node }) => node);
};

test('anyone can ask for an invitation from the public site, once', async () => {
  const email = `${crypto.randomUUID()}@example.com`;
  const first = await signUp({ email });

  expect(first.status).toBe(200);
  expect(first.headers.get('access-control-allow-origin')).toBe('*');

  const answer = await first.text();
  const [person] = await findPeople(email);

  expect(person?.invitationRequestedAt).toBeTruthy();

  // The answer does not tell whether we already knew the address.
  const second = await signUp({ email: email.toUpperCase() });

  expect([second.status, await second.text()]).toEqual([200, answer]);
  expect(await findPeople(email)).toEqual([person]);
});

test('a person in the trash who asks again comes back', async () => {
  const email = `${crypto.randomUUID()}@example.com`;

  await signUp({ email });

  const [person] = await findPeople(email);

  await client.mutation({ deletePerson: { __args: { id: person!.id }, id: true } });
  expect(await findPeople(email)).toEqual([]);

  expect((await signUp({ email })).status).toBe(200);
  expect(await findPeople(email)).toMatchObject([{ id: person!.id }]);
});

test('robots and wrong addresses add nobody', async () => {
  const email = `${crypto.randomUUID()}@example.com`;

  expect((await signUp({ email, website: 'https://spam.example' })).status).toBe(200);
  expect((await signUp({ email: 'giulia' })).status).toBe(422);
  expect(await findPeople(email)).toEqual([]);
});
