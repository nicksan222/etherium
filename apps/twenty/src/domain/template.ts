import type { BudgetLine } from './budget';
import { addDays, dueInstant, romeDate } from './calendar-date';
import { DomainError } from './domain-error';

export type TemplateItem = {
  key: string;
  kind: 'TASK' | 'BUDGET_LINE';
  title: string;
  dueOffsetDays: number;
  dependsOnKey: string | null;
  position: number;
  /** What a budget line starts with; `null` for a task. */
  budget: Omit<BudgetLine, 'chosenAmount'> | null;
};

export type PlannedItem = {
  /** `eventProjectId:key`, unique, so a repeated run finds what it already created. */
  sourceKey: string;
  kind: TemplateItem['kind'];
  title: string;
  dueDate: string;
  dueOffsetDays: number;
  dependsOnSourceKey: string | null;
  budget: TemplateItem['budget'];
};

export type DatedTask = {
  id: string;
  title: string;
  /** Written like `toISOString` does. */
  dueAt: string | null;
  dueOffsetDays: number | null;
};

export type DueDateProposal = {
  taskId: string;
  title: string;
  currentDate: string | null;
  proposedDate: string | null;
  reason: 'MOVES' | 'OFF_PLAN';
};

/** Plans what a template creates, each dependency before the items that link to it. */
export function planTemplate({
  eventProjectId,
  eventDate,
  items
}: {
  eventProjectId: string;
  eventDate: string;
  items: TemplateItem[];
}): PlannedItem[] {
  rejectDuplicateKeys(items);
  rejectUnknownDependencies(items);
  rejectBudgetDependencies(items);

  const sourceKey = (key: string) => `${eventProjectId}:${key}`;

  return dependenciesFirst(items).map(({ key, dependsOnKey, position: _, ...item }) => ({
    ...item,
    sourceKey: sourceKey(key),
    dueDate: addDays(eventDate, item.dueOffsetDays),
    dependsOnSourceKey: dependsOnKey === null ? null : sourceKey(dependsOnKey)
  }));
}

/**
 * Proposes dates for a moved event. A task that is not where the old date put it is reported and
 * never moved: somebody edited it, or changed the date of the event without its tasks.
 */
export function proposeNewDueDates({
  oldDate,
  newDate,
  tasks
}: {
  oldDate: string;
  newDate: string;
  tasks: DatedTask[];
}): DueDateProposal[] {
  return tasks.flatMap(({ id, title, dueAt, dueOffsetDays }): DueDateProposal[] => {
    // A date already moved is what an interrupted attempt left done.
    if (dueOffsetDays === null || dueAt === dueInstant(addDays(newDate, dueOffsetDays))) return [];

    const task = { taskId: id, title, currentDate: dueAt && romeDate(new Date(dueAt)) };

    return dueAt === dueInstant(addDays(oldDate, dueOffsetDays))
      ? [{ ...task, proposedDate: addDays(newDate, dueOffsetDays), reason: 'MOVES' }]
      : [{ ...task, proposedDate: null, reason: 'OFF_PLAN' }];
  });
}

function rejectDuplicateKeys(items: TemplateItem[]): void {
  const repeated = items.filter(({ key }) => items.filter((other) => other.key === key).length > 1);

  if (repeated.length > 0)
    throw new DomainError(
      'TEMPLATE_DUPLICATE_KEY',
      `Queste voci del modello hanno la stessa chiave: ${names(repeated)}.`
    );
}

function rejectUnknownDependencies(items: TemplateItem[]): void {
  const keys = new Set(items.map(({ key }) => key));
  const unlinked = items.filter(
    ({ dependsOnKey }) => dependsOnKey !== null && !keys.has(dependsOnKey)
  );

  if (unlinked.length > 0)
    throw new DomainError(
      'TEMPLATE_UNKNOWN_DEPENDENCY',
      `Queste voci dipendono da una voce che non è nel modello: ${names(unlinked)}.`
    );
}

/** Twenty links a task only to another task. */
function rejectBudgetDependencies(items: TemplateItem[]): void {
  const taskKeys = new Set(items.filter(({ kind }) => kind === 'TASK').map(({ key }) => key));
  const wrong = items.filter(
    ({ key, dependsOnKey }) =>
      dependsOnKey !== null && !(taskKeys.has(key) && taskKeys.has(dependsOnKey))
  );

  if (wrong.length > 0)
    throw new DomainError(
      'TEMPLATE_DEPENDENCY_NOT_TASK',
      `Solo un'attività può dipendere, e solo da un'altra attività: ${names(wrong)}.`
    );
}

/** Orders by position, but climbs from each item to its dependencies and places those first. */
function dependenciesFirst(items: TemplateItem[]): TemplateItem[] {
  const byKey = new Map<string | null, TemplateItem>(items.map((item) => [item.key, item]));
  const ordered = new Set<TemplateItem>();

  for (const item of items.toSorted((a, b) => a.position - b.position)) {
    const chain: TemplateItem[] = [];
    let next: TemplateItem | undefined = item;

    while (next) {
      if (chain.includes(next)) throw cycleError(chain.slice(chain.indexOf(next)));

      chain.push(next);
      next = byKey.get(next.dependsOnKey);
    }

    for (const link of chain.toReversed()) ordered.add(link);
  }

  return [...ordered];
}

function cycleError(cycle: TemplateItem[]): DomainError {
  return new DomainError(
    'TEMPLATE_CYCLE',
    `Queste voci del modello dipendono da sé stesse, direttamente o in cerchio: ${names(cycle)}.`
  );
}

function names(items: TemplateItem[]): string {
  return items.map(({ title, key }) => `«${title}» (${key})`).join(', ');
}
