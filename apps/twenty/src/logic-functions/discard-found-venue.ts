import { discardFoundVenue } from 'src/commands/add-found-venue';
import { memberRoute, requireId } from 'src/commands/route';
import { foundVenueRepository } from 'src/repositories/found-venue';
import { defineLogicFunction } from 'twenty-sdk/define';

export default defineLogicFunction({
  universalIdentifier: '43e32b32-4382-46ee-9aab-9f01076a61b9',
  name: 'discard-found-venue',
  description: 'Scarta una sede trovata sul web.',
  timeoutSeconds: 60,
  httpRouteTriggerSettings: {
    path: '/discard-found-venue',
    httpMethod: 'POST',
    isAuthRequired: true
  },
  handler: ({ body }: { body: unknown }, context) =>
    memberRoute(context, () =>
      discardFoundVenue(requireId(body, 'recordId'), foundVenueRepository())
    )
});
