import type { Actor } from '../domain/actor';
import { addDays } from '../domain/calendar-date';
import { DomainError } from '../domain/domain-error';
import { proposeNewDueDates } from '../domain/template';
import type { DueDateProposal } from '../domain/template';
import type { ActionLogRepository } from '../repositories/action-log';
import type { EventRepository } from '../repositories/event';
import type { EventPlanRepository } from '../repositories/event-plan';
import { requireDatedEvent } from './apply-template';
import { requireDone, runCommand } from './run-command';

type Repositories = {
  events: EventRepository;
  eventPlan: EventPlanRepository;
  actionLog: ActionLogRepository;
};

/** Says what moving the event would change. It changes nothing. */
export async function proposeReschedule(
  { eventProjectId, newDate }: { eventProjectId: string; newDate: string },
  { events, eventPlan }: Pick<Repositories, 'events' | 'eventPlan'>
): Promise<DueDateProposal[]> {
  requireDate(newDate);

  const { eventDate } = await requireDatedEvent(events, eventProjectId);
  const tasks = await eventPlan.findTasks(eventProjectId);

  return proposeNewDueDates({ oldDate: eventDate, newDate, tasks });
}

/** Moves the event and only the tasks the person confirmed. */
export async function rescheduleTasks(
  input: {
    eventProjectId: string;
    newDate: string;
    confirmedTaskIds: string[];
    actor: Actor;
  },
  repositories: Repositories
): Promise<{ moved: number }> {
  const { eventProjectId, newDate, confirmedTaskIds, actor } = input;
  const { events, eventPlan, actionLog } = repositories;

  const moves = (await proposeReschedule(input, repositories)).flatMap(
    ({ taskId, proposedDate }) =>
      proposedDate && confirmedTaskIds.includes(taskId) ? [{ taskId, date: proposedDate }] : []
  );

  const result = await runCommand({
    command: 'event.reschedule',
    actor,
    subject: { type: 'eventProject', id: eventProjectId },
    // Repeating it changes nothing more, and an event can go back to a date it already had.
    idempotencyKey: `event:${eventProjectId}:reschedule:${crypto.randomUUID()}`,
    actionLog,
    async execute() {
      for (const { taskId, date } of moves) await eventPlan.setDueDate(taskId, date);

      // Last, because until then the old date is what tells which tasks are still to move.
      await events.setDate(eventProjectId, newDate);

      return { moved: moves.length };
    }
  });

  return requireDone(result);
}

function requireDate(value: string): void {
  try {
    addDays(value, 0);
  } catch (cause) {
    throw new DomainError('DATE_INVALID', 'Indica una data valida.', { cause });
  }
}
