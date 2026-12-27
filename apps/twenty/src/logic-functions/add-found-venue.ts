import { addFoundVenue } from 'src/commands/add-found-venue';
import { memberRoute, readFlag, requireId } from 'src/commands/route';
import { actionLogRepository } from 'src/repositories/action-log';
import { foundVenueRepository } from 'src/repositories/found-venue';
import { venueRepository } from 'src/repositories/venue';
import { defineLogicFunction } from 'twenty-sdk/define';

export default defineLogicFunction({
  universalIdentifier: '430fc486-e396-44c3-8627-96ee00f63ed9',
  name: 'add-found-venue',
  description: 'Aggiunge alle nostre sedi una sede trovata sul web.',
  timeoutSeconds: 120,
  httpRouteTriggerSettings: { path: '/add-found-venue', httpMethod: 'POST', isAuthRequired: true },
  handler: ({ body }: { body: unknown }, context) =>
    memberRoute(context, (actor) =>
      addFoundVenue(
        {
          foundVenueId: requireId(body, 'recordId'),
          isConfirmed: readFlag(body, 'isConfirmed'),
          actor
        },
        {
          foundVenues: foundVenueRepository(),
          venues: venueRepository(),
          actionLog: actionLogRepository()
        }
      )
    )
});
