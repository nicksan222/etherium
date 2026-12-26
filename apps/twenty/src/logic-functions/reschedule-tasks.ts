import { proposeReschedule, rescheduleTasks } from 'src/commands/reschedule-tasks';
import { memberRoute, readText, readTexts, requireId } from 'src/commands/route';
import { actionLogRepository } from 'src/repositories/action-log';
import { eventRepository } from 'src/repositories/event';
import { eventPlanRepository } from 'src/repositories/event-plan';
import { defineLogicFunction } from 'twenty-sdk/define';

export default defineLogicFunction({
  universalIdentifier: 'b5143e46-0fec-40de-b2cc-90c684a6b344',
  name: 'reschedule-tasks',
  description: 'Propone le nuove scadenze di un evento spostato e applica solo quelle confermate.',
  timeoutSeconds: 120,
  httpRouteTriggerSettings: { path: '/reschedule-tasks', httpMethod: 'POST', isAuthRequired: true },
  handler: ({ body }: { body: unknown }, context) =>
    memberRoute(context, async (actor) => {
      const confirmedTaskIds = readTexts(body, 'confirmedTaskIds');
      const move = {
        eventProjectId: requireId(body, 'recordId'),
        newDate: readText(body, 'newDate')
      };
      const repositories = {
        events: eventRepository(),
        eventPlan: eventPlanRepository(),
        actionLog: actionLogRepository()
      };

      return confirmedTaskIds
        ? rescheduleTasks({ ...move, confirmedTaskIds, actor }, repositories)
        : { proposals: await proposeReschedule(move, repositories) };
    })
});
