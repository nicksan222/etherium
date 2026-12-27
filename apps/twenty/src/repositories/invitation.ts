import { CoreApiClient } from 'twenty-client-sdk/core';

import { alsoDeleted } from './create-once';
import { findPersonByEmail } from './person';
import type { FoundPerson } from './person';

export type Invitee = Pick<FoundPerson, 'id' | 'requestedAt' | 'inTrash'>;

export type InvitationRepository = {
  /** Looks in the trash as well: a person there still holds their address. */
  findByEmail(email: string): Promise<Invitee | undefined>;
  create(email: string, requestedAt: Date): Promise<string>;
  invite(personId: string, requestedAt: Date): Promise<void>;
  restore(personId: string): Promise<void>;
};

export function invitationRepository(client = new CoreApiClient()): InvitationRepository {
  return {
    findByEmail: (email) => findPersonByEmail(client, email, alsoDeleted),
    async create(email, requestedAt) {
      const { createPerson } = await client.mutation({
        createPerson: {
          __args: {
            data: {
              emails: { primaryEmail: email },
              invitationRequestedAt: requestedAt.toISOString()
            }
          },
          id: true
        }
      });

      return createPerson!.id;
    },
    async invite(id, requestedAt) {
      await client.mutation({
        updatePerson: {
          __args: { id, data: { invitationRequestedAt: requestedAt.toISOString() } },
          id: true
        }
      });
    },
    async restore(id) {
      await client.mutation({ restorePerson: { __args: { id }, id: true } });
    }
  };
}
