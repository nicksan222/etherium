import { CoreApiClient } from 'twenty-client-sdk/core';

import { alsoDeleted } from './create-once';

export type EraseRepository = {
  exists(personId: string): Promise<boolean>;
  /** Deletes the person for good, trash included. Twenty empties every link to them. */
  destroy(personId: string): Promise<void>;
};

/** Acts as the person who called: whoever may not destroy a person by hand cannot do it here. */
export function eraseRepository(client = new CoreApiClient()): EraseRepository {
  return {
    async exists(personId) {
      const { people } = await client.query({
        people: {
          __args: { filter: { id: { eq: personId }, ...alsoDeleted }, first: 1 },
          edges: { node: { id: true } }
        }
      });

      return Boolean(people?.edges.length);
    },
    async destroy(personId) {
      await client.mutation({ destroyPerson: { __args: { id: personId }, id: true } });
    }
  };
}
