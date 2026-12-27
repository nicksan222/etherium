import { memberRoute, requireId } from 'src/commands/route';
import { retryVenueSearch } from 'src/commands/start-venue-search';
import { RUN_VENUE_SEARCH_FUNCTION_UNIVERSAL_IDENTIFIER } from 'src/constants/venue-search';
import { venueSearchRepository } from 'src/repositories/venue-search';
import { defineLogicFunction } from 'twenty-sdk/define';
import { enqueueJobs } from 'twenty-sdk/logic-function';

export default defineLogicFunction({
  universalIdentifier: '3dfd78cb-23dc-49fc-a63e-977292250ca3',
  name: 'retry-venue-search',
  description: 'Ripete una ricerca di sedi che non è riuscita.',
  timeoutSeconds: 60,
  httpRouteTriggerSettings: {
    path: '/retry-venue-search',
    httpMethod: 'POST',
    isAuthRequired: true
  },
  handler: ({ body }: { body: unknown }, context) =>
    memberRoute(context, () =>
      retryVenueSearch(
        { searchId: requireId(body, 'recordId'), now: new Date() },
        {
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
