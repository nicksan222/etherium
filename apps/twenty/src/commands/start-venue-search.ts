import { romeDate } from '../domain/calendar-date';
import { DomainError } from '../domain/domain-error';
import { formatDate } from '../domain/format';
import { checkRequest, isInterrupted, readPeople } from '../domain/venue-search';
import type { VenueSearchRepository } from '../repositories/venue-search';
import type { ZoneRepository } from '../repositories/zone';

/** Runs a search after the request that asked for it, since it takes minutes. */
type Enqueue = (searchId: string) => Promise<{ enqueued: boolean }>;

type Repositories = {
  zones: Pick<ZoneRepository, 'findName'>;
  searches: VenueSearchRepository;
  enqueue: Enqueue;
};

/** Records what to look for in a zone and leaves the search itself to run on its own. */
export async function startVenueSearch(
  input: { zoneId: string; request: string; people: string; now: Date },
  { zones, searches, enqueue }: Repositories
): Promise<{ searchId: string }> {
  const { zoneId, now } = input;
  const request = checkRequest(input.request);
  const people = readPeople(input.people);
  const zoneName = await zones.findName(zoneId);

  if (zoneName === undefined) throw new DomainError('ZONE_NOT_FOUND', 'La zona non esiste.');

  await closeInterrupted({ zoneId, now }, searches);

  const searchId = await searches.create({
    name: `${zoneName} · ${formatDate(romeDate(now))}`,
    zoneId,
    request,
    people,
    startedAt: now.toISOString()
  });

  await startOrFail(searchId, { searches, enqueue });

  return { searchId };
}

/** Runs again a search that failed, or that stopped without saying so. */
export async function retryVenueSearch(
  { searchId, now }: { searchId: string; now: Date },
  { searches, enqueue }: Omit<Repositories, 'zones'>
): Promise<void> {
  const search = await searches.find(searchId);

  if (!search) throw new DomainError('SEARCH_NOT_FOUND', 'La ricerca non esiste.');

  if (search.status === 'DONE')
    throw new DomainError('SEARCH_DONE', 'Questa ricerca è già conclusa: avviane una nuova.');

  await closeInterrupted({ zoneId: search.zoneId, now }, searches);
  await searches.restart(searchId, now.toISOString());
  await startOrFail(searchId, { searches, enqueue });
}

/** One search at a time for each zone, but one that stopped halfway does not block it forever. */
async function closeInterrupted(
  { zoneId, now }: { zoneId: string; now: Date },
  searches: VenueSearchRepository
): Promise<void> {
  const running = await searches.findRunning(zoneId);

  if (running.some((search) => !isInterrupted(search, now)))
    throw new DomainError(
      'SEARCH_RUNNING',
      'In questa zona c’è già una ricerca in corso: attendi che finisca.'
    );

  for (const { id } of running)
    await searches.finish(id, { status: 'FAILED', note: 'La ricerca si è interrotta.' });
}

async function startOrFail(
  searchId: string,
  { searches, enqueue }: Omit<Repositories, 'zones'>
): Promise<void> {
  const { enqueued } = await enqueue(searchId).catch(() => ({ enqueued: false }));

  if (enqueued) return;

  const note = 'La ricerca non è partita. Riprova tra poco.';

  await searches.finish(searchId, { status: 'FAILED', note });

  throw new DomainError('SEARCH_NOT_STARTED', note);
}
