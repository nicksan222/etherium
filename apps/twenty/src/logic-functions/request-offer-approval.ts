import { requestOfferApproval } from 'src/commands/request-offer-approval';
import { memberRoute, requireId } from 'src/commands/route';
import { actionLogRepository } from 'src/repositories/action-log';
import { approvalRepository } from 'src/repositories/approval';
import { offerRepository } from 'src/repositories/offer';
import { defineLogicFunction } from 'twenty-sdk/define';

export default defineLogicFunction({
  universalIdentifier: '421149e9-6c29-4c9a-b88d-aa3f840f5e92',
  name: 'request-offer-approval',
  description: 'Chiede il sì al contenuto esatto di un’offerta.',
  timeoutSeconds: 30,
  httpRouteTriggerSettings: {
    path: '/request-offer-approval',
    httpMethod: 'POST',
    isAuthRequired: true
  },
  handler: ({ body }: { body: unknown }, context) =>
    memberRoute(context, (actor) =>
      requestOfferApproval(
        { offerId: requireId(body, 'recordId'), actor, now: new Date() },
        {
          offers: offerRepository(),
          approvals: approvalRepository(),
          actionLog: actionLogRepository()
        }
      )
    )
});
