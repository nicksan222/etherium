import { erasePerson } from 'src/commands/erase-person';
import { memberRoute, requireId } from 'src/commands/route';
import { actionLogRepository } from 'src/repositories/action-log';
import { eraseRepository } from 'src/repositories/erase-person';
import { defineLogicFunction } from 'twenty-sdk/define';

export default defineLogicFunction({
  universalIdentifier: '86874d9d-143a-471c-9fd1-bca7f1f2a636',
  name: 'erase-person',
  description: 'Cancella per sempre una persona e dice quali copie restano da eliminare a mano.',
  timeoutSeconds: 30,
  httpRouteTriggerSettings: { path: '/erase-person', httpMethod: 'POST', isAuthRequired: true },
  handler: ({ body }: { body: unknown }, context) =>
    memberRoute(context, (actor) =>
      erasePerson(
        { personId: requireId(body, 'recordId'), actor },
        { people: eraseRepository(), actionLog: actionLogRepository() }
      )
    )
});
