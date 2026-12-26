import { approve } from 'src/commands/approve';
import { memberRoute, requireId } from 'src/commands/route';
import { actionLogRepository } from 'src/repositories/action-log';
import { approvalRepository } from 'src/repositories/approval';
import { memberRights } from 'src/repositories/member-rights';
import { defineLogicFunction } from 'twenty-sdk/define';

export default defineLogicFunction({
  universalIdentifier: '15cdc3e3-ef4c-4a04-9d25-ee4b907421f0',
  name: 'approve',
  description: 'Approva il contenuto esatto di una richiesta. Solo una persona può farlo.',
  timeoutSeconds: 30,
  httpRouteTriggerSettings: { path: '/approve', httpMethod: 'POST', isAuthRequired: true },
  handler: (event: { body: unknown }, context) =>
    memberRoute(context, (actor) =>
      approve(
        { approvalId: requireId(event.body, 'recordId'), actor },
        {
          approvals: approvalRepository(),
          actionLog: actionLogRepository(),
          rights: memberRights()
        }
      )
    )
});
