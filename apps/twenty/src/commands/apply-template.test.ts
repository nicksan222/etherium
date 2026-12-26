import { beforeEach, expect, test } from 'vite-plus/test';

import { inMemoryEvent, taskItems } from '../__tests__/fakes/in-memory-event';
import type { TemplateItem } from '../domain/template';
import { applyTemplate } from './apply-template';

let event = inMemoryEvent();

beforeEach(() => {
  event = inMemoryEvent();
});

const actor = { kind: 'MEMBER', memberId: 'member-1' } as const;

const apply = (eventProjectId = 'event-1') =>
  applyTemplate({ eventProjectId, templateId: 'template-1', actor }, event);

const catering: TemplateItem = {
  key: 'catering',
  kind: 'BUDGET_LINE',
  title: 'Catering',
  dueOffsetDays: 0,
  dependsOnKey: null,
  position: 9,
  budget: {
    direction: 'COST',
    basis: 'PER_GUEST',
    plannedAmount: { amountMicros: '45000000', currencyCode: 'EUR' }
  }
};

test('creates dated tasks, linked to each other, and budget lines', async () => {
  event.items.push(...taskItems(2), catering);

  expect(await apply()).toEqual({ created: 3, existing: 0 });
  expect(event.rows.tasks).toMatchObject([
    { sourceKey: 'event-1:task-1', dueDate: '2027-05-30', dependsOnId: null },
    { sourceKey: 'event-1:task-2', dueDate: '2027-06-06', dependsOnId: 'task-1' }
  ]);
  expect(event.rows.budgetLines).toMatchObject([
    { sourceKey: 'event-1:catering', name: 'Catering', basis: 'PER_GUEST', direction: 'COST' }
  ]);
});

test('completes what stopped after the third of eight tasks, with nothing twice', async () => {
  event.items.push(...taskItems(8));
  event.failures.afterTasks = 3;

  await expect(apply()).rejects.toThrow('offline');
  expect(event.rows.tasks).toHaveLength(3);

  event.failures.afterTasks = undefined;

  expect(await apply()).toEqual({ created: 5, existing: 3 });
  expect(event.rows.tasks).toHaveLength(8);
  expect(event.rows.tasks[3]).toMatchObject({ dependsOnId: 'task-3' });
});

test('adds only the items somebody added to the template later', async () => {
  event.items.push(...taskItems(2));
  await apply();
  event.items.push(catering);

  expect(await apply()).toEqual({ created: 1, existing: 2 });
});

test('creates nothing from a template that goes in circles', async () => {
  const [first, second] = taskItems(2) as [TemplateItem, TemplateItem];

  event.items.push({ ...first, dependsOnKey: 'task-2' }, second);

  await expect(apply()).rejects.toMatchObject({ code: 'TEMPLATE_CYCLE' });
  expect(event.rows.tasks).toEqual([]);
});

test('refuses an empty template, a missing event and an event without a date', async () => {
  await expect(apply()).rejects.toMatchObject({ code: 'TEMPLATE_EMPTY' });
  await expect(apply('event-2')).rejects.toMatchObject({ code: 'EVENT_NOT_FOUND' });

  event = inMemoryEvent(null);

  await expect(apply()).rejects.toMatchObject({ code: 'EVENT_DATE_MISSING' });
});
