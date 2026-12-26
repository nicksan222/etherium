import { freezeOffer } from 'src/commands/freeze-offer';
import { memberRoute, requireId } from 'src/commands/route';
import { SENT_OFFER_DOCUMENT_FIELD_UNIVERSAL_IDENTIFIER } from 'src/constants/sent-offer';
import { actionLogRepository } from 'src/repositories/action-log';
import { approvalRepository } from 'src/repositories/approval';
import { offerRepository } from 'src/repositories/offer';
import { sentOfferRepository } from 'src/repositories/sent-offer';
import { defineLogicFunction } from 'twenty-sdk/define';

export default defineLogicFunction({
  universalIdentifier: 'b362ab51-3fa4-4e6b-ba36-aa3c12c9674e',
  name: 'freeze-offer',
  description: 'Usa l’approvazione e conserva la copia esatta dell’offerta con il suo documento.',
  timeoutSeconds: 60,
  httpRouteTriggerSettings: { path: '/freeze-offer', httpMethod: 'POST', isAuthRequired: true },
  handler: ({ body }: { body: unknown }, context) =>
    memberRoute(context, (actor) =>
      freezeOffer(
        { offerId: requireId(body, 'recordId'), actor, now: new Date() },
        {
          offers: offerRepository(),
          sentOffers: sentOfferRepository(SENT_OFFER_DOCUMENT_FIELD_UNIVERSAL_IDENTIFIER),
          approvals: approvalRepository(),
          actionLog: actionLogRepository()
        }
      )
    )
});
