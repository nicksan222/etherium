import { CoreApiClient } from 'twenty-client-sdk/core';

import type { SearchBrief, SearchStatus } from '../domain/venue-search';

export type VenueSearch = SearchBrief & {
  id: string;
  zoneId: string;
  status: SearchStatus;
  startedAt: string | null;
};

type NewSearch = {
  name: string;
  zoneId: string;
  request: string;
  people: number | null;
  startedAt: string;
};

export type VenueSearchRepository = {
  find(id: string): Promise<VenueSearch | undefined>;
  findRunning(zoneId: string): Promise<{ id: string; startedAt: string | null }[]>;
  create(search: NewSearch): Promise<string>;
  restart(id: string, startedAt: string): Promise<void>;
  finish(id: string, outcome: { status: 'DONE' | 'FAILED'; note: string }): Promise<void>;
};

export function venueSearchRepository(client = new CoreApiClient()): VenueSearchRepository {
  const update = async (
    id: string,
    data: { status: SearchStatus; note: string; startedAt?: string }
  ) => {
    await client.mutation({ updateVenueSearch: { __args: { id, data }, id: true } });
  };

  return {
    async find(id) {
      const { venueSearches } = await client.query({
        venueSearches: {
          __args: { filter: { id: { eq: id } }, first: 1 },
          edges: {
            node: {
              id: true,
              request: true,
              people: true,
              status: true,
              startedAt: true,
              zone: { id: true, name: true, province: true, region: true }
            }
          }
        }
      });
      const node = venueSearches?.edges[0]?.node;

      if (!node?.zone) return undefined;

      const { zone } = node;

      return {
        id: node.id,
        zoneId: zone.id,
        zone: {
          name: zone.name ?? '',
          province: zone.province ?? '',
          region: zone.region ?? ''
        },
        request: node.request ?? '',
        people: node.people ?? null,
        status: node.status as SearchStatus,
        startedAt: node.startedAt ?? null
      };
    },
    async findRunning(zoneId) {
      const { venueSearches } = await client.query({
        venueSearches: {
          __args: { filter: { zoneId: { eq: zoneId }, status: { eq: 'RUNNING' } } },
          edges: { node: { id: true, startedAt: true } }
        }
      });

      return (venueSearches?.edges ?? []).map(({ node }) => ({
        id: node.id,
        startedAt: node.startedAt ?? null
      }));
    },
    async create(search) {
      const { createVenueSearch } = await client.mutation({
        createVenueSearch: { __args: { data: { ...search, status: 'RUNNING' } }, id: true }
      });

      return createVenueSearch!.id;
    },
    restart: (id, startedAt) => update(id, { status: 'RUNNING', note: '', startedAt }),
    finish: update
  };
}
