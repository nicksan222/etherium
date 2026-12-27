import { CoreApiClient } from 'twenty-client-sdk/core';

import { sameEmail } from '../domain/lead';
import { pageSize, readAll } from './all-pages';
import type { alsoDeleted } from './create-once';

export type Person = { id: string; companyId: string | null };

export type FoundPerson = Person & { requestedAt: Date | null; inTrash: boolean };

export type PersonRepository = {
  findByEmail(email: string): Promise<Person | undefined>;
  create(person: { email: string; name: string }): Promise<string>;
};

/** Finds the person who holds an address, whatever its capitals. `scope` can add the trash. */
export async function findPersonByEmail(
  client: CoreApiClient,
  email: string,
  scope: Partial<typeof alsoDeleted> = {}
): Promise<FoundPerson | undefined> {
  // `_` and `%` mean "anything" to the server, so what it finds is compared again here.
  const candidates = await readAll(async (after) => {
    const { people } = await client.query({
      people: {
        __args: {
          filter: { emails: { primaryEmail: { ilike: email.trim() } }, ...scope },
          first: pageSize,
          after
        },
        edges: {
          node: {
            id: true,
            companyId: true,
            invitationRequestedAt: true,
            deletedAt: true,
            emails: { primaryEmail: true }
          }
        },
        pageInfo: { hasNextPage: true, endCursor: true }
      }
    });

    return people;
  });

  const person = candidates.find(({ emails }) => sameEmail(emails?.primaryEmail ?? '', email));

  return (
    person && {
      id: person.id,
      companyId: person.companyId ?? null,
      requestedAt: person.invitationRequestedAt ? new Date(person.invitationRequestedAt) : null,
      inTrash: Boolean(person.deletedAt)
    }
  );
}

export function personRepository(client = new CoreApiClient()): PersonRepository {
  return {
    async findByEmail(email) {
      const person = await findPersonByEmail(client, email);

      return person && { id: person.id, companyId: person.companyId };
    },
    async create({ email, name }) {
      const [firstName = '', ...rest] = name.trim().split(/\s+/);

      const { createPerson } = await client.mutation({
        createPerson: {
          __args: {
            data: {
              name: { firstName, lastName: rest.join(' ') },
              emails: { primaryEmail: email.trim() }
            }
          },
          id: true
        }
      });

      return createPerson!.id;
    }
  };
}
