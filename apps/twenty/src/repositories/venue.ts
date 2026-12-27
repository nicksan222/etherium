import { CoreApiClient } from 'twenty-client-sdk/core';

import type { KnownVenue } from '../domain/venue-recognition';
import { pageSize, readAll } from './all-pages';
import { alsoDeleted, createOnce } from './create-once';

type NewVenue = {
  name: string;
  municipality: string;
  address: string;
  description: string;
  sourceUrl: string;
  sourceKey: string;
  email: string;
  phone: string;
};

type Capacity = { people: number; sourceUrl: string };

export type VenueRepository = {
  /** Every venue, trash included, so one that somebody deleted does not look new. */
  findKnown(): Promise<KnownVenue[]>;
  create(venue: NewVenue): Promise<{ id: string; created: boolean }>;
  coverZone(venueId: string, zoneId: string): Promise<void>;
  /** Records how many people the whole venue holds, once, for a person to verify. */
  recordCapacity(venueId: string, capacity: Capacity): Promise<void>;
};

/** The space that stands for a venue whose rooms we do not know yet. */
const wholeVenue = 'Intera sede';

export function venueRepository(client = new CoreApiClient()): VenueRepository {
  const findZoneIds = async () => {
    const coverages = await readAll(async (after) => {
      const page = await client.query({
        zoneCoverages: {
          __args: { filter: { venueId: { is: 'NOT_NULL' } }, first: pageSize, after },
          edges: { node: { venueId: true, zoneId: true } },
          pageInfo: { hasNextPage: true, endCursor: true }
        }
      });

      return page.zoneCoverages;
    });

    const zoneIds = new Map<string, string[]>();

    for (const { venueId, zoneId } of coverages)
      if (venueId && zoneId) zoneIds.set(venueId, [...(zoneIds.get(venueId) ?? []), zoneId]);

    return zoneIds;
  };

  const createWholeVenue = async (venueId: string) => {
    const { createVenueSpace } = await client.mutation({
      createVenueSpace: { __args: { data: { name: wholeVenue, venueId } }, id: true }
    });

    return createVenueSpace!.id;
  };

  return {
    async findKnown() {
      const covered = await findZoneIds();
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
        zoneIds: covered.get(id) ?? []
      }));
    },
    create: ({ name, municipality, address, description, sourceUrl, sourceKey, email, phone }) =>
      createOnce(
        async () => {
          const { createVenue } = await client.mutation({
            createVenue: {
              __args: {
                data: {
                  name,
                  description,
                  location: { addressStreet1: address, addressCity: municipality },
                  sourceUrl: { primaryLinkUrl: sourceUrl },
                  sourceKey,
                  ...(email && { emails: { primaryEmail: email } }),
                  // Twenty works out the country, which for +39 can also be the Vatican.
                  ...(phone && {
                    phones: { primaryPhoneNumber: phone, primaryPhoneCallingCode: '+39' }
                  })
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
      const { zoneCoverages } = await client.query({
        zoneCoverages: {
          __args: { filter: { zoneId: { eq: zoneId }, venueId: { eq: venueId } }, first: 1 },
          edges: { node: { id: true } }
        }
      });

      if (zoneCoverages?.edges[0]) return;

      await client.mutation({
        createZoneCoverage: { __args: { data: { venueId, zoneId } }, id: true }
      });
    },
    async recordCapacity(venueId, { people, sourceUrl }) {
      const { venueSpaces } = await client.query({
        venueSpaces: {
          __args: { filter: { venueId: { eq: venueId }, name: { eq: wholeVenue } }, first: 1 },
          edges: { node: { id: true, capacities: { edges: { node: { id: true } } } } }
        }
      });
      const space = venueSpaces?.edges[0]?.node;

      if (space?.capacities?.edges[0]) return;

      await client.mutation({
        createSpaceCapacity: {
          __args: {
            data: {
              name: `${wholeVenue}: ${people} persone`,
              spaceId: space?.id ?? (await createWholeVenue(venueId)),
              maxPeople: people,
              sourceUrl: { primaryLinkUrl: sourceUrl }
            }
          },
          id: true
        }
      });
    }
  };
}
