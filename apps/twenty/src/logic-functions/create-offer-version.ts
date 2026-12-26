import { createOfferVersion } from 'src/commands/create-offer-version';
import { memberRoute, requireId } from 'src/commands/route';
import { actionLogRepository } from 'src/repositories/action-log';
import { offerRepository } from 'src/repositories/offer';
import { defineLogicFunction } from 'twenty-sdk/define';

export default defineLogicFunction({
  universalIdentifier: '3ba46329-e157-4c6d-8bc6-df31cd8324e6',
  name: 'create-offer-version',
  description:
    'Riapre un’offerta inviata come versione successiva, senza toccare la copia inviata.',
  timeoutSeconds: 30,
  httpRouteTriggerSettings: {
    path: '/create-offer-version',
    httpMethod: 'POST',
    isAuthRequired: true
  },
  handler: ({ body }: { body: unknown }, context) =>
    memberRoute(context, (actor) =>
      createOfferVersion(
        { offerId: requireId(body, 'recordId'), actor },
        { offers: offerRepository(), actionLog: actionLogRepository() }
      )
    )
});
