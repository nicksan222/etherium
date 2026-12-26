import { expect, test } from 'vite-plus/test';

import { duplicate, graphqlServer, page } from '../__tests__/fakes/graphql-server';
import { eventPlanRepository } from './event-plan';

const task = {
  sourceKey: 'event-1:menu',
  title: 'Menu',
  dueDate: '2027-04-14',
  dueOffsetDays: -60,
  dependsOnId: null
};

const line = {
  sourceKey: 'event-1:catering',
  name: 'Catering',
  source: 'Modello',
  direction: 'COST',
  basis: 'PER_GUEST',
  plannedAmount: null
} as const;

test('creates a task due on the right day and a budget line', async () => {
  const { client, requests } = graphqlServer(
    { data: { createTask: { id: 'task-1' } } },
    { data: { createBudgetLine: { id: 'line-1' } } }
  );
  const plan = eventPlanRepository(client);

  expect(await plan.createTask('event-1', task)).toEqual({ id: 'task-1', created: true });
  expect(await plan.createBudgetLine('event-1', line)).toEqual({ id: 'line-1', created: true });
  expect(requests).toMatchObject([
    {
      variables: {
        v1: {
          eventProjectId: 'event-1',
          templateItemKey: 'event-1:menu',
          dueAt: '2027-04-14T10:00:00.000Z',
          status: 'TODO'
        }
      }
    },
    { variables: { v1: { ...line, eventProjectId: 'event-1' } } }
  ]);
});

test('finds what already has the key, in the trash too', async () => {
  const { client, requests } = graphqlServer(
    duplicate,
    page('tasks', [{ id: 'task-1' }]),
    duplicate,
    page('budgetLines', [{ id: 'line-1' }])
  );
  const plan = eventPlanRepository(client);

  expect(await plan.createTask('event-1', task)).toEqual({ id: 'task-1', created: false });
  expect(await plan.createBudgetLine('event-1', line)).toEqual({ id: 'line-1', created: false });
  expect(requests[1]?.variables).toMatchObject({
    v1: {
      templateItemKey: { eq: 'event-1:menu' },
      or: [{ deletedAt: { is: 'NULL' } }, { deletedAt: { is: 'NOT_NULL' } }]
    }
  });
});

test('reads when tasks are due and moves one', async () => {
  const { client, requests } = graphqlServer(
    page('tasks', [
      { id: 'task-1', title: 'Menu', dueAt: '2027-07-14T22:30:00.000Z', dueOffsetDays: -60 },
      { id: 'task-2', title: null, dueAt: null, dueOffsetDays: null }
    ]),
    { data: { updateTask: { id: 'task-1' } } }
  );
  const plan = eventPlanRepository(client);

  expect(await plan.findTasks('event-1')).toEqual([
    { id: 'task-1', title: 'Menu', dueAt: '2027-07-14T22:30:00.000Z', dueOffsetDays: -60 },
    { id: 'task-2', title: '', dueAt: null, dueOffsetDays: null }
  ]);

  await plan.setDueDate('task-1', '2027-07-20');

  expect(requests[1]?.variables).toEqual({
    v1: 'task-1',
    v2: { dueAt: '2027-07-20T10:00:00.000Z' }
  });
});

test('tells which event has a line', async () => {
  const { client } = graphqlServer(
    page('budgetLines', [{ id: 'line-1', eventProjectId: 'event-1' }]),
    page('budgetLines', [])
  );
  const plan = eventPlanRepository(client);

  expect(await plan.findEventOfLine('event-1:catering')).toBe('event-1');
  expect(await plan.findEventOfLine('event-2:catering')).toBeUndefined();
});
