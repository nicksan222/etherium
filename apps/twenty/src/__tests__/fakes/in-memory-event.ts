import { dueInstant } from 'src/domain/calendar-date';
import type { TemplateItem } from 'src/domain/template';
import type { EventRepository } from 'src/repositories/event';
import type { EventPlanRepository } from 'src/repositories/event-plan';
import type { TemplateRepository } from 'src/repositories/template';

import { inMemoryActionLog } from './in-memory-action-log';

type Row = Record<string, unknown> & { id: string; sourceKey: string };

/** One event with its plan, in memory. Unique keys hold as they do in the database. */
export function inMemoryEvent(eventDate: string | null = '2027-06-13') {
  const events = [{ id: 'event-1', name: 'Festa', sourceKey: '', eventDate }] as (Row & {
    name: string;
    eventDate: string | null;
  })[];
  const tasks: Row[] = [];
  const budgetLines: Row[] = [];
  const clients: Row[] = [];
  const items: TemplateItem[] = [];
  const failures: { afterTasks?: number } = {};

  const addOnce = <T extends Row>(rows: T[], row: Omit<T, 'id'>, prefix: string) => {
    const existing = rows.find(({ sourceKey }) => sourceKey === row.sourceKey);

    if (existing) return { id: existing.id, created: false };

    const id = `${prefix}-${rows.length + 1}`;

    rows.push({ ...row, id } as T);

    return { id, created: true };
  };

  const repositories = {
    actionLog: inMemoryActionLog(),
    templates: { findItems: async () => items } satisfies TemplateRepository,
    events: {
      find: async (id) => events.find((event) => event.id === id),
      findBySourceKey: async (key) => events.find(({ sourceKey }) => sourceKey === key),
      create: async (event) => addOnce(events, event, 'event'),
      async setDate(id, date) {
        events.find((event) => event.id === id)!.eventDate = date;
      },
      async setClient(id, client) {
        addOnce(clients, { ...client, sourceKey: id }, 'role');
      }
    } satisfies EventRepository,
    eventPlan: {
      async createTask(eventProjectId, task) {
        if (tasks.length === failures.afterTasks) throw new Error('offline');

        return addOnce(tasks, { ...task, eventProjectId }, 'task');
      },
      createBudgetLine: async (eventProjectId, line) =>
        addOnce(budgetLines, { ...line, eventProjectId }, 'line'),
      findEventOfLine: async (key) =>
        budgetLines.find(({ sourceKey }) => sourceKey === key)?.eventProjectId as
          | string
          | undefined,
      findTasks: async () =>
        tasks.map(({ id, title, dueDate, dueOffsetDays }) => ({
          id,
          title: String(title),
          dueAt: dueInstant(String(dueDate)),
          dueOffsetDays: Number(dueOffsetDays)
        })),
      async setDueDate(id, dueDate) {
        tasks.find((task) => task.id === id)!.dueDate = dueDate;
      }
    } satisfies EventPlanRepository
  };

  return { ...repositories, rows: { events, tasks, budgetLines, clients }, items, failures };
}

/** Tasks one week apart, each depending on the one before. */
export function taskItems(count: number): TemplateItem[] {
  return Array.from({ length: count }, (_, index) => ({
    key: `task-${index + 1}`,
    kind: 'TASK',
    title: `Attività ${index + 1}`,
    dueOffsetDays: (index - count) * 7,
    dependsOnKey: index > 0 ? `task-${index}` : null,
    position: index,
    budget: null
  }));
}
