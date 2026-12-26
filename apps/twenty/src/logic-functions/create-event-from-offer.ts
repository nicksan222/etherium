import { createEventFromOffer } from 'src/commands/create-event-from-offer';
import { memberRoute, readText, requireId } from 'src/commands/route';
import { SENT_OFFER_DOCUMENT_FIELD_UNIVERSAL_IDENTIFIER } from 'src/constants/sent-offer';
import { actionLogRepository } from 'src/repositories/action-log';
import { eventRepository } from 'src/repositories/event';
import { eventPlanRepository } from 'src/repositories/event-plan';
import { opportunityRepository } from 'src/repositories/opportunity';
import { sentOfferRepository } from 'src/repositories/sent-offer';
import { templateRepository } from 'src/repositories/template';
import { defineLogicFunction } from 'twenty-sdk/define';

export default defineLogicFunction({
  universalIdentifier: 'fb86f959-ba02-4734-a293-7493010cf6f2',
  name: 'create-event-from-offer',
  description:
    'Crea un evento da un’offerta accettata, o ne aggiunge i ricavi a un evento esistente.',
  timeoutSeconds: 120,
  httpRouteTriggerSettings: {
    path: '/create-event-from-offer',
    httpMethod: 'POST',
    isAuthRequired: true
  },
  handler: ({ body }: { body: unknown }, context) =>
    memberRoute(context, (actor) =>
      createEventFromOffer(
        {
          sentOfferId: requireId(body, 'recordId'),
          target: readText(body, 'eventProjectId')
            ? { kind: 'EXISTING', eventProjectId: requireId(body, 'eventProjectId') }
            : { kind: 'NEW', templateId: requireId(body, 'templateId') },
          actor
        },
        {
          events: eventRepository(),
          eventPlan: eventPlanRepository(),
          templates: templateRepository(),
          opportunities: opportunityRepository(),
          sentOffers: sentOfferRepository(SENT_OFFER_DOCUMENT_FIELD_UNIVERSAL_IDENTIFIER),
          actionLog: actionLogRepository()
        }
      )
    )
});
