import { DomainError } from '../domain/domain-error';
import { needsJudgement, rateVenue } from '../domain/venue-rating';
import { recogniseVenue } from '../domain/venue-recognition';
import { parseFoundVenues } from '../domain/venue-search';
import type { FoundVenue } from '../domain/venue-search';
import { checkSources } from '../domain/venue-source';
import type { CheckedVenue } from '../domain/venue-source';
import type { ActionLogRepository } from '../repositories/action-log';
import type { FoundVenueRepository, RatedVenue } from '../repositories/found-venue';
import type { VenueRepository } from '../repositories/venue';
import type { VenueJudge } from '../repositories/venue-judge';
import type { VenueSearch, VenueSearchRepository } from '../repositories/venue-search';
import type { WebPageRepository } from '../repositories/web-page';
import type { WebSearch } from '../repositories/web-search';
import { runCommand } from './run-command';

type Repositories = {
  searches: VenueSearchRepository;
  foundVenues: FoundVenueRepository;
  venues: Pick<VenueRepository, 'findKnown'>;
  web: WebSearch;
  pages: WebPageRepository;
  judge: VenueJudge;
  actionLog: ActionLogRepository;
};

const notRated = 'La valutazione automatica non è disponibile: le sedi sono da verificare a mano.';

/**
 * Searches the web, checks each venue on its own page, rates it and saves the list. The queue may
 * deliver a search twice, so each start of it runs once.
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

/** Gives back what the person should know about the result, if anything. */
async function searchAndSave(search: VenueSearch, repositories: Repositories): Promise<string> {
  const { foundVenues, venues, web } = repositories;

  // An earlier run saved its list and stopped before it could say so.
  if (await foundVenues.existFor(search.id)) return '';

  const found = parseFoundVenues(await web.findVenues(search));
  const checked = await checkOnPages(found, repositories.pages);

  if (checked.length === 0) return '';

  const known = await venues.findKnown(search.zoneId);
  const rated = await Promise.all(checked.map((venue) => rate(venue, search, repositories.judge)));
  const results = rated.map(({ venue }) => ({
    ...venue,
    recognition: recogniseVenue(venue, known)
  }));

  await foundVenues.createAll(search.id, results);

  return rated.some(({ isMissingJudgement }) => isMissingJudgement) ? notRated : '';
}

/** Opens each page once, though several venues may share it. */
async function checkOnPages(
  found: FoundVenue[],
  pages: WebPageRepository
): Promise<CheckedVenue[]> {
  const urls = new Set(
    found.flatMap(({ sourceUrl, capacity }) => [sourceUrl, capacity?.sourceUrl ?? sourceUrl])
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
): Promise<{ venue: Omit<RatedVenue, 'recognition'>; isMissingJudgement: boolean }> {
  const { description } = venue;
  const isAsked = description !== '' && needsJudgement(venue, people);
  const judgement = isAsked ? await judge.judge({ request, description }) : null;

  return {
    venue: { ...venue, rating: rateVenue({ venue, people, judgement }) },
    isMissingJudgement: isAsked && !judgement
  };
}
