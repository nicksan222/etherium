import { venueSourceKey } from '../domain/venue-recognition';
import type { FoundVenueRepository, StoredVenue } from '../repositories/found-venue';
import type { VenueRepository } from '../repositories/venue';

type Repositories = {
  foundVenues: Pick<FoundVenueRepository, 'setState'>;
  venues: Pick<VenueRepository, 'create' | 'coverZone' | 'recordCapacity'>;
};

/**
 * Makes a venue of ours out of one a search found, with its zone and capacity. Every step can be
 * repeated, so an attempt that stopped halfway is completed. Gives back nothing when the
 * municipality is missing, since it tells two venues with one name apart.
 */
export async function saveVenue(
  found: StoredVenue,
  { foundVenues, venues }: Repositories
): Promise<string | undefined> {
  const sourceKey = venueSourceKey(found.name, found.municipality);

  if (!sourceKey) return undefined;

  const { id } = await venues.create({ ...found, sourceKey });

  await venues.coverZone(id, found.zoneId);

  if (found.capacity) await venues.recordCapacity(id, found.capacity);

  await foundVenues.setState(found.id, 'ADDED', { id, contactStatus: 'TO_CONTACT' });

  return id;
}
