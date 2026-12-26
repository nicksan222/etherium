import type { Actor } from '../domain/actor';
import { DomainError } from '../domain/domain-error';
import { planTemplate } from '../domain/template';
import type { PlannedItem } from '../domain/template';
import type { ActionLogRepository } from '../repositories/action-log';
import type { EventRepository } from '../repositories/event';
import type { EventPlanRepository } from '../repositories/event-plan';
import type { TemplateRepository } from '../repositories/template';
import { requireDone, runCommand } from './run-command';

export type TemplateRepositories = {
  events: EventRepository;
  eventPlan: EventPlanRepository;
  templates: TemplateRepository;
  actionLog: ActionLogRepository;
};

/**
 * Creates the tasks and the budget lines of a template. Applying it again, also after it stopped
 * halfway, creates only what is missing.
 */
export async function applyTemplate(
  input: { eventProjectId: string; templateId: string; actor: Actor },
  { events, eventPlan, templates, actionLog }: TemplateRepositories
): Promise<{ created: number; existing: number }> {
  const { eventProjectId, templateId, actor } = input;
  const { eventDate } = await requireDatedEvent(events, eventProjectId);
  const items = await requireTemplateItems(templates, templateId);
  const plan = planTemplate({ eventProjectId, eventDate, items });

  const result = await runCommand({
    command: 'event.apply-template',
    actor,
    subject: { type: 'eventProject', id: eventProjectId },
    // Each item has its own unique key, so a repeated run needs no key of its own to be safe.
    idempotencyKey: `event:${eventProjectId}:template:${templateId}:${crypto.randomUUID()}`,
    actionLog,
    execute: () => createPlan(eventProjectId, plan, eventPlan)
  });

  return requireDone(result);
}

export async function requireTemplateItems(templates: TemplateRepository, templateId: string) {
  const items = await templates.findItems(templateId);

  if (items.length === 0)
    throw new DomainError('TEMPLATE_EMPTY', 'Il modello non ha ancora nessuna voce.');

  return items;
}

export async function requireEvent(events: EventRepository, id: string) {
  const event = await events.find(id);

  if (!event) throw new DomainError('EVENT_NOT_FOUND', "L'evento non esiste.");

  return event;
}

export async function requireDatedEvent(events: EventRepository, id: string) {
  const event = await requireEvent(events, id);

  if (!event.eventDate)
    throw new DomainError('EVENT_DATE_MISSING', "Indica prima la data dell'evento.");

  return { ...event, eventDate: event.eventDate };
}

/** Creates in the order of the plan, where each task comes after the one it depends on. */
async function createPlan(
  eventProjectId: string,
  plan: PlannedItem[],
  eventPlan: EventPlanRepository
) {
  const ids = new Map<string | null, string>();
  let created = 0;

  for (const { sourceKey, title, dueDate, dueOffsetDays, dependsOnSourceKey, budget } of plan) {
    const outcome = budget
      ? await eventPlan.createBudgetLine(eventProjectId, {
          ...budget,
          sourceKey,
          name: title,
          source: 'Modello'
        })
      : await eventPlan.createTask(eventProjectId, {
          sourceKey,
          title,
          dueDate,
          dueOffsetDays,
          dependsOnId: ids.get(dependsOnSourceKey) ?? null
        });

    ids.set(sourceKey, outcome.id);

    if (outcome.created) created += 1;
  }

  return { created, existing: plan.length - created };
}
