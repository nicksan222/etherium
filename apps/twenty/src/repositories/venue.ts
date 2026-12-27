import { CoreApiClient } from 'twenty-client-sdk/core';

import type { KnownVenue } from '../domain/venue-recognition';
import { pageSize, readAll } from './all-pages';
import { alsoDeleted, createOnce } from './create-once';

type NewVenue = {
  name: string;
  municipality: string;
  address: string;
  sourceUrl: string;
  sourceKey: string;
};

export type VenueRepository = {
  /** Every venue, trash included, so one that somebody deleted does not look new. */
  findKnown(zoneId: string): Promise<KnownVenue[]>;
  create(venue: NewVenue): Promise<{ id: string; created: boolean }>;
  coverZone(venueId: string, zoneId: string): Promise<void>;
};

export function venueRepository(client = new CoreApiClient()): VenueRepository {
  /** The venues that cover the zone, or only the one asked about. */
  const findCovering = async (zoneId: string, venueId?: string) => {
    const coverages = await readAll(async (after) => {
      const page = await client.query({
        zoneCoverages: {
          __args: {
            filter: {
              zoneId: { eq: zoneId },
              venueId: venueId ? { eq: venueId } : { is: 'NOT_NULL' }
            },
            first: pageSize,
            after
          },
          edges: { node: { venueId: true } },
          pageInfo: { hasNextPage: true, endCursor: true }
        }
      });

      return page.zoneCoverages;
    });

    return new Set(coverages.map((coverage) => coverage.venueId));
  };

  return {
    async findKnown(zoneId) {
      const covering = await findCovering(zoneId);
      const venues = await readAll(async (after) => {
        const page = await client.query({
          venues: {
            __args: { filter: alsoDeleted, first: pageSize, after },
            edges: {
              node: {
                id: true,
                name: true,
                sourceUrl: { primaryLinkUrl: true },
                sourceKey: true,
                contactStatus: true
              }
            },
            pageInfo: { hasNextPage: true, endCursor: true }
          }
        });

        return page.venues;
      });

      return venues.map(({ id, name, sourceUrl, sourceKey, contactStatus }) => ({
        id,
        name: name ?? '',
        website: sourceUrl?.primaryLinkUrl ?? null,
        sourceKey: sourceKey ?? null,
        contactStatus: contactStatus ?? null,
        isInZone: covering.has(id)
      }));
    },
    create: ({ name, municipality, address, sourceUrl, sourceKey }) =>
      createOnce(
        async () => {
          const { createVenue } = await client.mutation({
            createVenue: {
              __args: {
                data: {
                  name,
                  location: { addressStreet1: address, addressCity: municipality },
                  sourceUrl: { primaryLinkUrl: sourceUrl },
                  sourceKey
                }
              },
              id: true
            }
          });

          return createVenue!.id;
        },
        async () => {
          const { venues } = await client.query({
            venues: {
              __args: { filter: { sourceKey: { eq: sourceKey }, ...alsoDeleted }, first: 1 },
              edges: { node: { id: true } }
            }
          });

          return venues?.edges[0]?.node.id;
        }
      ),
    async coverZone(venueId, zoneId) {
      const covering = await findCovering(zoneId, venueId);

      if (covering.has(venueId)) return;

      await client.mutation({
        createZoneCoverage: { __args: { data: { venueId, zoneId } }, id: true }
      });
    }
  };
}
