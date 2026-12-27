import type { Member } from '../domain/actor';
import { DomainError } from '../domain/domain-error';
import { recogniseVenue, venueSourceKey } from '../domain/venue-recognition';
import type { ActionLogRepository } from '../repositories/action-log';
import type { FoundVenueRepository, StoredVenue } from '../repositories/found-venue';
import type { VenueRepository } from '../repositories/venue';
import { requireDone, retryCommand } from './run-command';

type Repositories = {
  foundVenues: FoundVenueRepository;
  venues: VenueRepository;
  actionLog: ActionLogRepository;
};

type Addition = {
  foundVenueId: string;
  /** The person saw which of our venues it may be, and says it is another one. */
  isConfirmed: boolean;
  actor: Member;
};

/** Makes a venue of ours out of one a search found, and links it to the zone of the search. */
export async function addFoundVenue(
  { foundVenueId, isConfirmed, actor }: Addition,
  { foundVenues, venues, actionLog }: Repositories
): Promise<{ venueId: string }> {
  const found = await requireOpen(foundVenueId, foundVenues);
  const sourceKey = venueSourceKey(found.name, found.municipality);

  if (!sourceKey)
    throw new DomainError('MUNICIPALITY_MISSING', 'Scrivi il comune prima di aggiungere la sede.');

  const result = await retryCommand({
    command: 'found-venue.add',
    actor,
    subject: { type: 'foundVenue', id: foundVenueId },
    idempotencyKey: `found-venue:${foundVenueId}:add`,
    actionLog,
    async execute() {
      // Somebody may have added it since the search, or written the municipality that was missing.
      await refuseKnown({ found, isConfirmed }, { foundVenues, venues });

      const { id } = await venues.create({ ...found, sourceKey });

      await venues.coverZone(id, found.zoneId);
      await foundVenues.setState(foundVenueId, 'ADDED', { id, contactStatus: 'TO_CONTACT' });

      return id;
    }
  });

  return { venueId: requireDone(result) };
}

export async function discardFoundVenue(
  foundVenueId: string,
  foundVenues: FoundVenueRepository
): Promise<void> {
  await requireOpen(foundVenueId, foundVenues);
  await foundVenues.setState(foundVenueId, 'DISCARDED');
}

async function requireOpen(id: string, foundVenues: FoundVenueRepository): Promise<StoredVenue> {
  const found = await foundVenues.find(id);

  if (!found) throw new DomainError('FOUND_VENUE_NOT_FOUND', 'La sede trovata non esiste.');

  if (found.state !== 'NEW' && found.state !== 'MAYBE_KNOWN')
    throw new DomainError('FOUND_VENUE_CLOSED', 'Questa sede è già stata gestita.');

  return found;
}

async function refuseKnown(
  { found, isConfirmed }: { found: StoredVenue; isConfirmed: boolean },
  { foundVenues, venues }: Pick<Repositories, 'foundVenues' | 'venues'>
): Promise<void> {
  const { state, venue } = recogniseVenue(found, await venues.findKnown(found.zoneId));

  if (state === 'NEW' || (state === 'MAYBE_KNOWN' && isConfirmed)) return;

  await foundVenues.setState(found.id, state, venue);

  throw state === 'KNOWN'
    ? new DomainError('VENUE_KNOWN', `La sede c’è già: «${venue.name}», forse nel cestino.`)
    : new DomainError(
        'VENUE_MAYBE_KNOWN',
        `Forse c’è già: «${venue.name}». Controlla e, se è un’altra, aggiungila di nuovo.`
      );
}
