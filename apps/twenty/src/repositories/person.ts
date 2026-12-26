import { CoreApiClient } from 'twenty-client-sdk/core';

import { sameEmail } from '../domain/lead';
import { pageSize, readAll } from './all-pages';

export type Person = { id: string; companyId: string | null };

export type PersonRepository = {
  findByEmail(email: string): Promise<Person | undefined>;
  create(person: { email: string; name: string }): Promise<string>;
};

export function personRepository(client = new CoreApiClient()): PersonRepository {
  return {
    async findByEmail(email) {
      // `_` and `%` mean "anything" to the server, so what it finds is compared again here.
      const candidates = await readAll(async (after) => {
        const { people } = await client.query({
          people: {
            __args: {
              filter: { emails: { primaryEmail: { ilike: email.trim() } } },
              first: pageSize,
              after
            },
            edges: { node: { id: true, companyId: true, emails: { primaryEmail: true } } },
            pageInfo: { hasNextPage: true, endCursor: true }
          }
        });

        return people;
      });
      const person = candidates.find(({ emails }) => sameEmail(emails?.primaryEmail ?? '', email));

      return person && { id: person.id, companyId: person.companyId ?? null };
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
