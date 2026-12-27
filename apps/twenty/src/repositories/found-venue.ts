import { CoreApiClient } from 'twenty-client-sdk/core';

import type { VenueRating } from '../domain/venue-rating';
import type { FoundState, KnownVenue, Recognition } from '../domain/venue-recognition';
import type { CheckedVenue } from '../domain/venue-source';

export type RatedVenue = CheckedVenue & { rating: VenueRating; recognition: Recognition };

export type StoredVenue = {
  id: string;
  name: string;
  municipality: string;
  address: string;
  sourceUrl: string;
  state: FoundState;
  zoneId: string;
};

type LinkedVenue = Pick<KnownVenue, 'id' | 'contactStatus'>;

export type FoundVenueRepository = {
  find(id: string): Promise<StoredVenue | undefined>;
  existFor(searchId: string): Promise<boolean>;
  createAll(searchId: string, venues: RatedVenue[]): Promise<void>;
  /** With the venue of ours it is, or may be, so its contact status always belongs to the link. */
  setState(id: string, state: FoundState, venue?: LinkedVenue): Promise<void>;
};

export function foundVenueRepository(client = new CoreApiClient()): FoundVenueRepository {
  return {
    async find(id) {
      const { foundVenues } = await client.query({
        foundVenues: {
          __args: { filter: { id: { eq: id } }, first: 1 },
          edges: {
            node: {
              id: true,
              name: true,
              municipality: true,
              streetAddress: true,
              sourceUrl: { primaryLinkUrl: true },
              state: true,
              venueSearch: { zoneId: true }
            }
          }
        }
      });
      const node = foundVenues?.edges[0]?.node;
      const zoneId = node?.venueSearch?.zoneId;

      if (!node || !zoneId) return undefined;

      return {
        id: node.id,
        name: node.name ?? '',
        municipality: node.municipality ?? '',
        address: node.streetAddress ?? '',
        sourceUrl: node.sourceUrl?.primaryLinkUrl ?? '',
        state: node.state as FoundState,
        zoneId
      };
    },
    async existFor(searchId) {
      const { foundVenues } = await client.query({
        foundVenues: {
          __args: { filter: { venueSearchId: { eq: searchId } }, first: 1 },
          edges: { node: { id: true } }
        }
      });

      return (foundVenues?.edges ?? []).length > 0;
    },
    async createAll(searchId, venues) {
      const data = venues.map(({ address, capacity, recognition, sourceUrl, ...venue }) => ({
        ...venue,
        streetAddress: address,
        venueSearchId: searchId,
        sourceUrl: { primaryLinkUrl: sourceUrl },
        capacity: capacity?.people ?? null,
        capacitySourceUrl: capacity && { primaryLinkUrl: capacity.sourceUrl },
        state: recognition.state,
        ...toLink(recognition.venue)
      }));

      await client.mutation({ createFoundVenues: { __args: { data }, id: true } });
    },
    async setState(id, state, venue) {
      await client.mutation({
        updateFoundVenue: { __args: { id, data: { state, ...(venue && toLink(venue)) } }, id: true }
      });
    }
  };
}

const toLink = (venue: LinkedVenue | null) => ({
  venueId: venue?.id ?? null,
  // The options of this field are those of the venue, which is where the value comes from.
  contactStatus: (venue?.contactStatus ?? null) as 'TO_CONTACT' | null
});
