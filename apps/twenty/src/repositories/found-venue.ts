import { CoreApiClient } from 'twenty-client-sdk/core';

import type { VenueRating } from '../domain/venue-rating';
import type { FoundState, KnownVenue, Recognition } from '../domain/venue-recognition';
import type { CheckedVenue } from '../domain/venue-source';

export type RatedVenue = Omit<CheckedVenue, 'zoneKey'> & {
  zoneId: string;
  rating: VenueRating;
  recognition: Recognition;
};

export type StoredVenue = Pick<
  CheckedVenue,
  'name' | 'municipality' | 'address' | 'description' | 'sourceUrl' | 'capacity' | 'isSourceChecked'
> & {
  id: string;
  email: string;
  phone: string;
  state: FoundState;
  zoneId: string;
};

type LinkedVenue = Pick<KnownVenue, 'id' | 'contactStatus'>;

export type FoundVenueRepository = {
  find(id: string): Promise<StoredVenue | undefined>;
  /** The venues of a search that nobody added, discarded or recognised. */
  findNew(searchId: string): Promise<StoredVenue[]>;
  existFor(searchId: string): Promise<boolean>;
  createAll(searchId: string, venues: RatedVenue[]): Promise<void>;
  /** With the venue of ours it is, or may be, so its contact status always belongs to the link. */
  setState(id: string, state: FoundState, venue?: LinkedVenue): Promise<void>;
};

const selection = {
  id: true,
  name: true,
  municipality: true,
  streetAddress: true,
  description: true,
  sourceUrl: { primaryLinkUrl: true },
  capacity: true,
  capacitySourceUrl: { primaryLinkUrl: true },
  email: true,
  phone: true,
  isSourceChecked: true,
  state: true,
  zoneId: true,
  venueSearch: { zoneId: true }
} as const;

export function foundVenueRepository(client = new CoreApiClient()): FoundVenueRepository {
  return {
    async find(id) {
      const { foundVenues } = await client.query({
        foundVenues: {
          __args: { filter: { id: { eq: id } }, first: 1 },
          edges: { node: selection }
        }
      });

      return foundVenues?.edges.flatMap(({ node }) => toStoredVenue(node) ?? [])[0];
    },
    async findNew(searchId) {
      const { foundVenues } = await client.query({
        foundVenues: {
          __args: { filter: { venueSearchId: { eq: searchId }, state: { eq: 'NEW' } } },
          edges: { node: selection }
        }
      });

      return (foundVenues?.edges ?? []).flatMap(({ node }) => toStoredVenue(node) ?? []);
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
      const data = venues.map(
        ({ address, capacity, contacts, recognition, sourceUrl, ...venue }) => ({
          ...venue,
          streetAddress: address,
          venueSearchId: searchId,
          sourceUrl: { primaryLinkUrl: sourceUrl },
          capacity: capacity?.people ?? null,
          capacitySourceUrl: capacity && { primaryLinkUrl: capacity.sourceUrl },
          email: contacts?.email ?? '',
          phone: contacts?.phone ?? '',
          contactSourceUrl: contacts && { primaryLinkUrl: contacts.sourceUrl },
          state: recognition.state,
          ...toLink(recognition.venue)
        })
      );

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

type Link = { primaryLinkUrl?: string | null } | null;

type FoundNode = {
  id: string;
  name?: string | null;
  municipality?: string | null;
  streetAddress?: string | null;
  description?: string | null;
  sourceUrl?: Link;
  capacity?: number | null;
  capacitySourceUrl?: Link;
  email?: string | null;
  phone?: string | null;
  isSourceChecked?: boolean | null;
  state?: string | null;
  zoneId?: string | null;
  venueSearch?: { zoneId?: string | null } | null;
};

/** Without a zone of its own, a venue belongs to the zone of its search. */
function toStoredVenue({ venueSearch, ...node }: FoundNode): StoredVenue | undefined {
  const zoneId = node.zoneId ?? venueSearch?.zoneId;

  return zoneId
    ? {
        id: node.id,
        ...toTexts(node),
        sourceUrl: node.sourceUrl?.primaryLinkUrl ?? '',
        capacity: toCapacity(node),
        isSourceChecked: node.isSourceChecked === true,
        state: node.state as FoundState,
        zoneId
      }
    : undefined;
}

const toTexts = (node: FoundNode) => ({
  name: node.name ?? '',
  municipality: node.municipality ?? '',
  address: node.streetAddress ?? '',
  description: node.description ?? '',
  email: node.email ?? '',
  phone: node.phone ?? ''
});

const toCapacity = ({ capacity, capacitySourceUrl }: FoundNode) =>
  capacity ? { people: capacity, sourceUrl: capacitySourceUrl?.primaryLinkUrl ?? '' } : null;
