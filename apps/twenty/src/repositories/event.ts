import { CoreApiClient } from 'twenty-client-sdk/core';

import { createOnce } from './create-once';

type NewEvent = {
  sourceKey: string;
  name: string;
  eventDate: string;
  expectedGuests: number | null;
  eventType: string;
};

type Client = { personId: string | null; companyId: string | null };

type Event = { id: string; name: string; eventDate: string | null };

export type EventRepository = {
  find(id: string): Promise<Event | undefined>;
  findBySourceKey(sourceKey: string): Promise<Event | undefined>;
  create(event: NewEvent): Promise<{ id: string; created: boolean }>;
  setDate(id: string, eventDate: string): Promise<void>;
  /** Adds the client of the event, unless an earlier attempt already did. */
  setClient(id: string, client: Client): Promise<void>;
};

export function eventRepository(client = new CoreApiClient()): EventRepository {
  const findBy = async (filter: { id: { eq: string } } | { sourceKey: { eq: string } }) => {
    const { eventProjects } = await client.query({
      eventProjects: {
        __args: { filter, first: 1 },
        edges: { node: { id: true, name: true, eventDate: true } }
      }
    });
    const node = eventProjects?.edges[0]?.node;

    return node && { id: node.id, name: node.name ?? '', eventDate: node.eventDate ?? null };
  };

  return {
    find: (id) => findBy({ id: { eq: id } }),
    findBySourceKey: (sourceKey) => findBy({ sourceKey: { eq: sourceKey } }),
    create: (event) =>
      createOnce(
        async () => {
          const { createEventProject } = await client.mutation({
            createEventProject: { __args: { data: { ...event, status: 'CONFIRMED' } }, id: true }
          });

          return createEventProject!.id;
        },
        async () => (await findBy({ sourceKey: { eq: event.sourceKey } }))?.id
      ),
    async setDate(id, eventDate) {
      await client.mutation({
        updateEventProject: { __args: { id, data: { eventDate } }, id: true }
      });
    },
    async setClient(eventProjectId, { personId, companyId }) {
      const { eventRoles } = await client.query({
        eventRoles: {
          __args: {
            filter: { eventProjectId: { eq: eventProjectId }, part: { eq: 'CLIENT' } },
            first: 1
          },
          edges: { node: { id: true } }
        }
      });

      if (eventRoles?.edges.length) return;

      // The name says the role and not who, so erasing the person leaves nothing behind.
      const data = {
        name: 'Committente',
        part: 'CLIENT',
        eventProjectId,
        personId,
        companyId
      } as const;

      await client.mutation({ createEventRole: { __args: { data }, id: true } });
    }
  };
}
