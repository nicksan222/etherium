import { memberRoute, readText, requireId } from 'src/commands/route';
import { startVenueSearch } from 'src/commands/start-venue-search';
import { RUN_VENUE_SEARCH_FUNCTION_UNIVERSAL_IDENTIFIER } from 'src/constants/venue-search';
import { venueSearchRepository } from 'src/repositories/venue-search';
import { zoneRepository } from 'src/repositories/zone';
import { defineLogicFunction } from 'twenty-sdk/define';
import { enqueueJobs } from 'twenty-sdk/logic-function';

export default defineLogicFunction({
  universalIdentifier: '863d796f-9402-409d-ad33-9f830e639d6f',
  name: 'start-venue-search',
  description: 'Avvia la ricerca sul web di sedi in una zona.',
  timeoutSeconds: 60,
  httpRouteTriggerSettings: {
    path: '/start-venue-search',
    httpMethod: 'POST',
    isAuthRequired: true
  },
  handler: ({ body }: { body: unknown }, context) =>
    memberRoute(context, () =>
      startVenueSearch(
        {
          zoneId: requireId(body, 'recordId'),
          request: readText(body, 'request'),
          people: readText(body, 'people'),
          now: new Date()
        },
        {
          zones: zoneRepository(),
          searches: venueSearchRepository(),
          enqueue: (searchId) =>
            enqueueJobs({
              logicFunctionUniversalIdentifier: RUN_VENUE_SEARCH_FUNCTION_UNIVERSAL_IDENTIFIER,
              jobs: [{ payload: { searchId } }]
            })
        }
      )
    )
});
