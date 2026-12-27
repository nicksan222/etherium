import { DomainError } from '../domain/domain-error';
import { needsJudgement, rateVenue } from '../domain/venue-rating';
import type { VenueRating } from '../domain/venue-rating';
import { recogniseVenue } from '../domain/venue-recognition';
import { parseFoundVenues } from '../domain/venue-search';
import type { FoundVenue } from '../domain/venue-search';
import { checkSources } from '../domain/venue-source';
import type { CheckedVenue } from '../domain/venue-source';
import type { ActionLogRepository } from '../repositories/action-log';
import type { FoundVenueRepository } from '../repositories/found-venue';
import type { VenueRepository } from '../repositories/venue';
import type { VenueJudge } from '../repositories/venue-judge';
import type { VenueSearch, VenueSearchRepository } from '../repositories/venue-search';
import type { WebPageRepository } from '../repositories/web-page';
import type { WebSearch } from '../repositories/web-search';
import type { ZoneRepository } from '../repositories/zone';
import { runCommand } from './run-command';
import { saveVenue } from './save-venue';

type Repositories = {
  searches: VenueSearchRepository;
  foundVenues: FoundVenueRepository;
  venues: VenueRepository;
  zones: Pick<ZoneRepository, 'findByKeys'>;
  web: WebSearch;
  pages: WebPageRepository;
  judge: VenueJudge;
  actionLog: ActionLogRepository;
};

const notRated = 'La valutazione automatica non è disponibile: le sedi sono da verificare a mano.';

/**
 * Searches the web, checks each venue on its own page, rates it and adds the new ones to ours. The
 * queue may deliver a search twice, so each start of it runs once.
 */
export async function runVenueSearch(searchId: string, repositories: Repositories): Promise<void> {
  const { searches, actionLog } = repositories;
  const search = await searches.find(searchId);

  if (search?.status !== 'RUNNING') return;

  try {
    await runCommand({
      command: 'venue-search.run',
      actor: { kind: 'SYSTEM' },
      subject: { type: 'venueSearch', id: searchId },
      idempotencyKey: `venue-search:${searchId}:${search.startedAt}`,
      actionLog,
      async execute() {
        const note = await searchAndSave(search, repositories);

        await searches.finish(searchId, { status: 'DONE', note });
      }
    });
  } catch (error) {
    const isRefusal = error instanceof DomainError;

    await searches.finish(searchId, {
      status: 'FAILED',
      note: isRefusal ? error.message : 'Qualcosa non ha funzionato. Ripeti la ricerca.'
    });

    // Only what we did not foresee belongs in the errors of the function.
    if (!isRefusal) throw error;
  }
}

/** Gives back what the person should know about the result. */
async function searchAndSave(search: VenueSearch, repositories: Repositories): Promise<string> {
  // An earlier run may have listed what it found and stopped before adding all of it.
  const isListed = await repositories.foundVenues.existFor(search.id);
  const problem = isListed ? '' : await listFound(search, repositories);
  const { added, left } = await addConfirmed(search.id, repositories);

  return [
    `Sedi aggiunte alle nostre: ${added}.`,
    left > 0 && `Nuove, da controllare a mano: ${left}.`,
    problem
  ]
    .filter(Boolean)
    .join(' ');
}

/** Gives back what went wrong without stopping the search, if anything. */
async function listFound(search: VenueSearch, repositories: Repositories): Promise<string> {
  const { foundVenues, venues, web, zones } = repositories;
  const found = parseFoundVenues(await web.findVenues(search));
  const checked = await checkOnPages(found, repositories.pages);

  if (checked.length === 0) return '';

  const known = await venues.findKnown();
  const zoneIds = await zones.findByKeys(checked.flatMap(({ zoneKey }) => zoneKey ?? []));
  const rated = await Promise.all(checked.map((venue) => rate(venue, search, repositories.judge)));
  const results = rated.map(({ venue: { zoneKey, ...venue } }) => {
    const zoneId = zoneIds.get(zoneKey ?? '') ?? search.zoneId;

    return { ...venue, zoneId, recognition: recogniseVenue({ ...venue, zoneId }, known) };
  });

  await foundVenues.createAll(search.id, results);

  return rated.some(({ isMissingJudgement }) => isMissingJudgement) ? notRated : '';
}

/** Adds the new venues that their own page confirms. A person decides on the others. */
async function addConfirmed(
  searchId: string,
  repositories: Repositories
): Promise<{ added: number; left: number }> {
  const found = await repositories.foundVenues.findNew(searchId);
  let added = 0;

  for (const venue of found)
    if (venue.isSourceChecked && (await saveVenue(venue, repositories))) added += 1;

  return { added, left: found.length - added };
}

/** Opens each page once, though several venues may share it. */
async function checkOnPages(
  found: FoundVenue[],
  pages: WebPageRepository
): Promise<CheckedVenue[]> {
  const urls = new Set(
    found.flatMap(({ sourceUrl, capacity, contacts }) => [
      sourceUrl,
      capacity?.sourceUrl ?? sourceUrl,
      contacts?.sourceUrl ?? sourceUrl
    ])
  );
  const opened = new Map(
    await Promise.all([...urls].map(async (url) => [url, await pages.open(url)] as const))
  );

  return found.flatMap((venue) => checkSources(venue, (url) => opened.get(url)!) ?? []);
}

async function rate(
  venue: CheckedVenue,
  { request, people }: VenueSearch,
  judge: VenueJudge
): Promise<{ venue: CheckedVenue & { rating: VenueRating }; isMissingJudgement: boolean }> {
  const { description } = venue;
  const isAsked = description !== '' && needsJudgement(venue, people);
  const judgement = isAsked ? await judge.judge({ request, description }) : null;

  return {
    venue: { ...venue, rating: rateVenue({ venue, people, judgement }) },
    isMissingJudgement: isAsked && !judgement
  };
}
