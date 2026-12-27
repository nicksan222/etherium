import { runVenueSearch } from 'src/commands/run-venue-search';
import {
  RUN_VENUE_SEARCH_FUNCTION_UNIVERSAL_IDENTIFIER,
  VENUE_FINDER_AGENT_UNIVERSAL_IDENTIFIER
} from 'src/constants/venue-search';
import { typeSafeApiKey } from 'src/environment';
import { actionLogRepository } from 'src/repositories/action-log';
import { foundVenueRepository } from 'src/repositories/found-venue';
import { venueRepository } from 'src/repositories/venue';
import { venueJudge } from 'src/repositories/venue-judge';
import { venueSearchRepository } from 'src/repositories/venue-search';
import { webPageRepository } from 'src/repositories/web-page';
import { webSearch } from 'src/repositories/web-search';
import { zoneRepository } from 'src/repositories/zone';
import { defineLogicFunction } from 'twenty-sdk/define';
import { runAgent } from 'twenty-sdk/logic-function';

/** Only our own queue starts it: it has no route and no other trigger. */
export default defineLogicFunction({
  universalIdentifier: RUN_VENUE_SEARCH_FUNCTION_UNIVERSAL_IDENTIFIER,
  name: 'run-venue-search',
  description:
    'Cerca sul web le sedi di una ricerca avviata, le controlla, le valuta e aggiunge le nuove.',
  // The longest Twenty allows: a web search takes minutes.
  timeoutSeconds: 900,
  handler: ({ searchId }: { searchId: string }) =>
    runVenueSearch(searchId, {
      searches: venueSearchRepository(),
      foundVenues: foundVenueRepository(),
      venues: venueRepository(),
      zones: zoneRepository(),
      web: webSearch((input) =>
        runAgent({ agentUniversalIdentifier: VENUE_FINDER_AGENT_UNIVERSAL_IDENTIFIER, input })
      ),
      pages: webPageRepository(),
      judge: venueJudge(typeSafeApiKey),
      actionLog: actionLogRepository()
    })
});
