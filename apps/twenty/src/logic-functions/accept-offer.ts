import { acceptOffer } from 'src/commands/accept-offer';
import { memberRoute, readText, requireId } from 'src/commands/route';
import { SENT_OFFER_DOCUMENT_FIELD_UNIVERSAL_IDENTIFIER } from 'src/constants/sent-offer';
import { actionLogRepository } from 'src/repositories/action-log';
import { offerRepository } from 'src/repositories/offer';
import { sentOfferRepository } from 'src/repositories/sent-offer';
import { defineLogicFunction } from 'twenty-sdk/define';

export default defineLogicFunction({
  universalIdentifier: '4175b60a-4e7c-46e4-b7d3-f88e65978e2d',
  name: 'accept-offer',
  description: 'Registra che il cliente ha accettato ciò che ha ricevuto, con la prova.',
  timeoutSeconds: 30,
  httpRouteTriggerSettings: { path: '/accept-offer', httpMethod: 'POST', isAuthRequired: true },
  handler: ({ body }: { body: unknown }, context) =>
    memberRoute(context, (actor) =>
      acceptOffer(
        {
          sentOfferId: requireId(body, 'recordId'),
          acceptedByName: readText(body, 'acceptedByName'),
          evidence: readText(body, 'evidence'),
          actor,
          now: new Date()
        },
        {
          offers: offerRepository(),
          sentOffers: sentOfferRepository(SENT_OFFER_DOCUMENT_FIELD_UNIVERSAL_IDENTIFIER),
          actionLog: actionLogRepository()
        }
      )
    )
});
