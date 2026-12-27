import { CoreApiClient } from 'twenty-client-sdk/core';

import type { PresetZone } from '../domain/italian-zones';
import { pageSize, readAll } from './all-pages';
import { alsoDeleted } from './create-once';

export type ZoneRepository = {
  findName(id: string): Promise<string | undefined>;
  /** The keys in use, trash included, so a zone somebody deleted does not come back. */
  findSourceKeys(): Promise<string[]>;
  create(zones: PresetZone[]): Promise<void>;
};

export function zoneRepository(client = new CoreApiClient()): ZoneRepository {
  return {
    async findName(id) {
      const { zones } = await client.query({
        zones: {
          __args: { filter: { id: { eq: id } }, first: 1 },
          edges: { node: { name: true } }
        }
      });
      const node = zones?.edges[0]?.node;

      return node && (node.name ?? '');
    },
    async findSourceKeys() {
      const zones = await readAll(async (after) => {
        const page = await client.query({
          zones: {
            __args: { filter: alsoDeleted, first: pageSize, after },
            edges: { node: { sourceKey: true } },
            pageInfo: { hasNextPage: true, endCursor: true }
          }
        });

        return page.zones;
      });

      return zones.flatMap(({ sourceKey }) => sourceKey ?? []);
    },
    async create(zones) {
      const pending = [...zones];

      while (pending.length > 0)
        await client.mutation({
          createZones: { __args: { data: pending.splice(0, pageSize) }, id: true }
        });
    }
  };
}
