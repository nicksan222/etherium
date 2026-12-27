import { CoreApiClient } from 'twenty-client-sdk/core';

type Counterpart = { venueId: string | null; supplierId: string | null };

export type InteractionLinks = Counterpart & { eventRequest: Counterpart | null };

export type InteractionRepository = {
  find(id: string): Promise<InteractionLinks | undefined>;
  link(id: string, counterpart: Counterpart): Promise<void>;
};

export function interactionRepository(client = new CoreApiClient()): InteractionRepository {
  return {
    async find(id) {
      const { interactions } = await client.query({
        interactions: {
          __args: { filter: { id: { eq: id } }, first: 1 },
          edges: {
            node: {
              venueId: true,
              supplierId: true,
              eventRequest: { venueId: true, supplierId: true }
            }
          }
        }
      });
      const node = interactions?.edges[0]?.node;

      return (
        node && {
          ...counterpart(node),
          eventRequest: node.eventRequest ? counterpart(node.eventRequest) : null
        }
      );
    },
    async link(id, data) {
      await client.mutation({ updateInteraction: { __args: { id, data }, id: true } });
    }
  };
}

const counterpart = (record: Partial<Counterpart>): Counterpart => ({
  venueId: record.venueId ?? null,
  supplierId: record.supplierId ?? null
});
