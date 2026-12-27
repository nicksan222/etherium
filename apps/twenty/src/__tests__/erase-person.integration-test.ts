import { reapplyErasures, saveErasures } from 'scripts/reapply-erasures';
import { CoreApiClient } from 'twenty-client-sdk/core';
import { expect, test } from 'vite-plus/test';

import { callRoute, graphql, signIn } from './people';

const client = new CoreApiClient();

const createPerson = (id: string) =>
  client.mutation({
    createPerson: {
      __args: { data: { id, name: { firstName: 'Giulia', lastName: 'Esempio' } } },
      id: true
    }
  });

/** Looks in the trash as well. */
async function isKnown(id: string): Promise<boolean> {
  const { people } = await graphql(
    '/graphql',
    `
      query ($id: UUID!) {
        people(
          filter: {
            id: { eq: $id }
            or: [{ deletedAt: { is: NULL } }, { deletedAt: { is: NOT_NULL } }]
          }
        ) {
          edges {
            node {
              id
            }
          }
        }
      }
    `,
    { id }
  );

  return people.edges.length > 0;
}

test('an erased person is gone, and gone again after a backup brings them back', async () => {
  const personId = crypto.randomUUID();

  await createPerson(personId);

  const { createOpportunity } = await client.mutation({
    createOpportunity: {
      __args: { data: { name: 'Festa (esempio)', pointOfContactId: personId } },
      id: true
    }
  });

  expect(
    await callRoute('erase-person', { recordId: personId }, await signIn('tim'))
  ).toMatchObject({ status: 200, body: { remaining: { length: 5 } } });
  expect(await isKnown(personId)).toBe(false);

  const { opportunities } = await client.query({
    opportunities: {
      __args: { filter: { id: { eq: createOpportunity!.id } } },
      edges: { node: { pointOfContactId: true } }
    }
  });

  // The request stays, without the person.
  expect(opportunities?.edges).toEqual([{ node: { pointOfContactId: null } }]);

  const register = await saveErasures('');

  expect(register).toContain(personId);
  expect(await saveErasures(register)).toBe(register);

  // What restoring yesterday's backup would do.
  await createPerson(personId);

  expect(await reapplyErasures(register)).toBe(1);
  expect(await isKnown(personId)).toBe(false);
  expect(await reapplyErasures(register)).toBe(0);
});
