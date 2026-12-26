import { createOpportunityFromMessage } from 'src/commands/create-opportunity-from-message';
import { memberRoute, requireId } from 'src/commands/route';
import { actionLogRepository } from 'src/repositories/action-log';
import { messageRepository } from 'src/repositories/message';
import { opportunityRepository } from 'src/repositories/opportunity';
import { personRepository } from 'src/repositories/person';
import { defineLogicFunction } from 'twenty-sdk/define';

export default defineLogicFunction({
  universalIdentifier: '04ed5355-e3d4-4204-b59c-27e4d33c8458',
  name: 'create-opportunity-from-email',
  description: 'Apre una trattativa da un’email, con chi l’ha scritta come referente.',
  timeoutSeconds: 30,
  httpRouteTriggerSettings: {
    path: '/create-opportunity-from-email',
    httpMethod: 'POST',
    isAuthRequired: true
  },
  handler: ({ body }: { body: unknown }, context) =>
    memberRoute(context, (actor) =>
      createOpportunityFromMessage(
        { messageId: requireId(body, 'recordId'), actor },
        {
          messages: messageRepository(),
          people: personRepository(),
          opportunities: opportunityRepository(),
          actionLog: actionLogRepository()
        }
      )
    )
});
