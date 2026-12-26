import { CoreApiClient } from 'twenty-client-sdk/core';

import { alsoDeleted, createOnce } from './create-once';

type Opportunity = {
  id: string;
  name: string;
  eventDate: string | null;
  expectedGuests: number | null;
  eventType: string;
  pointOfContactId: string | null;
  companyId: string | null;
  eventProjectId: string | null;
};

type EmailOpportunity = {
  sourceKey: string;
  name: string;
  pointOfContactId: string;
  companyId: string | null;
};

export type OpportunityRepository = {
  find(id: string): Promise<Opportunity | undefined>;
  createFromEmail(opportunity: EmailOpportunity): Promise<{ id: string; created: boolean }>;
  linkEvent(id: string, eventProjectId: string): Promise<void>;
};

export function opportunityRepository(client = new CoreApiClient()): OpportunityRepository {
  return {
    async find(id) {
      const { opportunities } = await client.query({
        opportunities: {
          __args: { filter: { id: { eq: id } }, first: 1 },
          edges: {
            node: {
              id: true,
              name: true,
              eventDate: true,
              expectedGuests: true,
              eventType: true,
              pointOfContactId: true,
              companyId: true,
              eventProjectId: true
            }
          }
        }
      });
      const node = opportunities?.edges[0]?.node;

      return (
        node && {
          id: node.id,
          name: node.name ?? '',
          eventDate: node.eventDate ?? null,
          expectedGuests: node.expectedGuests ?? null,
          eventType: node.eventType ?? '',
          pointOfContactId: node.pointOfContactId ?? null,
          companyId: node.companyId ?? null,
          eventProjectId: node.eventProjectId ?? null
        }
      );
    },
    createFromEmail: (opportunity) =>
      createOnce(
        async () => {
          const { createOpportunity } = await client.mutation({
            createOpportunity: {
              __args: { data: { ...opportunity, leadSource: 'EMAIL', stage: 'NEW' } },
              id: true
            }
          });

          return createOpportunity!.id;
        },
        async () => {
          const { opportunities } = await client.query({
            opportunities: {
              __args: {
                filter: { sourceKey: { eq: opportunity.sourceKey }, ...alsoDeleted },
                first: 1
              },
              edges: { node: { id: true } }
            }
          });

          return opportunities?.edges[0]?.node.id;
        }
      ),
    async linkEvent(id, eventProjectId) {
      await client.mutation({
        updateOpportunity: { __args: { id, data: { eventProjectId } }, id: true }
      });
    }
  };
}
