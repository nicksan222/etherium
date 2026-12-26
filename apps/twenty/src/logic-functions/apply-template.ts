import { applyTemplate } from 'src/commands/apply-template';
import { memberRoute, requireId } from 'src/commands/route';
import { actionLogRepository } from 'src/repositories/action-log';
import { eventRepository } from 'src/repositories/event';
import { eventPlanRepository } from 'src/repositories/event-plan';
import { templateRepository } from 'src/repositories/template';
import { defineLogicFunction } from 'twenty-sdk/define';

export default defineLogicFunction({
  universalIdentifier: '27618b14-d4f2-4059-94cd-ba7306fa530d',
  name: 'apply-template',
  description:
    'Crea attività e voci di budget da un modello. Ripetuta, aggiunge solo ciò che manca.',
  timeoutSeconds: 120,
  httpRouteTriggerSettings: { path: '/apply-template', httpMethod: 'POST', isAuthRequired: true },
  handler: ({ body }: { body: unknown }, context) =>
    memberRoute(context, (actor) =>
      applyTemplate(
        {
          eventProjectId: requireId(body, 'recordId'),
          templateId: requireId(body, 'templateId'),
          actor
        },
        {
          events: eventRepository(),
          eventPlan: eventPlanRepository(),
          templates: templateRepository(),
          actionLog: actionLogRepository()
        }
      )
    )
});
