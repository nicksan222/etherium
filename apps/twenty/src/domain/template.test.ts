import { describe, expect, test } from 'vite-plus/test';

import { dueInstant } from './calendar-date';
import { planTemplate, proposeNewDueDates } from './template';
import type { DatedTask, TemplateItem } from './template';

const item = (key: string, changes: Partial<TemplateItem> = {}): TemplateItem => ({
  key,
  kind: 'TASK',
  title: `Voce ${key}`,
  dueOffsetDays: 0,
  dependsOnKey: null,
  position: 0,
  budget: null,
  ...changes
});

const plan = (items: TemplateItem[]) =>
  planTemplate({ eventProjectId: 'event-1', eventDate: '2027-03-29', items });

const plannedKeys = (items: TemplateItem[]) => plan(items).map(({ sourceKey }) => sourceKey);

describe('planTemplate', () => {
  test('gives a budget line its starting amount', () => {
    const budget = {
      direction: 'COST',
      basis: 'PER_GUEST',
      plannedAmount: { amountMicros: '40000000', currencyCode: 'EUR' }
    } as const;

    expect(plan([item('menu', { kind: 'BUDGET_LINE', budget })])).toMatchObject([
      { kind: 'BUDGET_LINE', budget }
    ]);
  });

  test.each([
    [
      'a task depends on a budget line',
      [item('menu', { kind: 'BUDGET_LINE' }), item('tables', { dependsOnKey: 'menu' })]
    ],
    [
      'a budget line depends on a task',
      [item('menu'), item('tables', { kind: 'BUDGET_LINE', dependsOnKey: 'menu' })]
    ]
  ])('refuses a template where %s, and names the item', (_case, items) => {
    expect(() => plan(items)).toThrow(
      expect.objectContaining({
        code: 'TEMPLATE_DEPENDENCY_NOT_TASK',
        message: expect.stringContaining('«Voce tables»')
      })
    );
  });

  test('dates an item from the event and links it to its dependency', () => {
    const items = [
      item('menu', { position: 1 }),
      item('tables', { dueOffsetDays: -1, dependsOnKey: 'menu', position: 2 })
    ];

    expect(plan(items)).toEqual([
      {
        sourceKey: 'event-1:menu',
        kind: 'TASK',
        title: 'Voce menu',
        budget: null,
        dueDate: '2027-03-29',
        dueOffsetDays: 0,
        dependsOnSourceKey: null
      },
      {
        sourceKey: 'event-1:tables',
        kind: 'TASK',
        title: 'Voce tables',
        budget: null,
        dueDate: '2027-03-28',
        dueOffsetDays: -1,
        dependsOnSourceKey: 'event-1:menu'
      }
    ]);
  });

  test('follows the position, but puts every dependency before its dependents', () => {
    const items = [
      item('d', { position: 4 }),
      item('c', { position: 3 }),
      item('b', { position: 2, dependsOnKey: 'c' }),
      item('a', { position: 1, dependsOnKey: 'b' })
    ];

    expect(plannedKeys(items)).toEqual(['event-1:c', 'event-1:b', 'event-1:a', 'event-1:d']);
  });

  test('keeps the given order between items with the same position', () => {
    expect(plannedKeys([item('b'), item('a')])).toEqual(['event-1:b', 'event-1:a']);
  });

  test('an empty template plans nothing', () => {
    expect(plan([])).toEqual([]);
  });

  test.each([
    {
      name: 'a repeated key',
      items: [item('a', { title: 'Menu' }), item('b'), item('a', { title: 'Sala' })],
      code: 'TEMPLATE_DUPLICATE_KEY',
      named: '«Menu» (a), «Sala» (a).'
    },
    {
      name: 'every dependency that does not exist',
      items: [item('a', { dependsOnKey: 'x' }), item('b'), item('c', { dependsOnKey: 'y' })],
      code: 'TEMPLATE_UNKNOWN_DEPENDENCY',
      named: '«Voce a» (a), «Voce c» (c).'
    },
    {
      name: 'an item that depends on itself',
      items: [item('a', { dependsOnKey: 'a' })],
      code: 'TEMPLATE_CYCLE',
      named: ': «Voce a» (a).'
    },
    {
      name: 'a cycle, without the item that only leads to it',
      items: [
        item('a', { dependsOnKey: 'b' }),
        item('b', { dependsOnKey: 'c' }),
        item('c', { dependsOnKey: 'b' })
      ],
      code: 'TEMPLATE_CYCLE',
      named: ': «Voce b» (b), «Voce c» (c).'
    }
  ])('refuses and names $name', ({ items, code, named }) => {
    expect(() => plan(items)).toThrow(
      expect.objectContaining({ code, message: expect.stringContaining(named) })
    );
  });
});

describe('proposeNewDueDates', () => {
  const task = (dueDate: string | null, dueOffsetDays: number | null): DatedTask => ({
    id: 'task-1',
    title: 'Conferma il menu',
    dueAt: dueDate && dueInstant(dueDate),
    dueOffsetDays
  });

  test.each([
    ['into summer time', -1, '2027-03-20', '2027-03-19', '2027-03-29', '2027-03-28'],
    ['out of summer time', -1, '2027-10-30', '2027-10-29', '2027-11-01', '2027-10-31'],
    ['when it is due on the day', 0, '2027-03-20', '2027-03-20', '2027-03-29', '2027-03-29']
  ])('moves a task with the event %s', (_, offset, oldDate, currentDate, newDate, proposedDate) => {
    expect(proposeNewDueDates({ oldDate, newDate, tasks: [task(currentDate, offset)] })).toEqual([
      { taskId: 'task-1', title: 'Conferma il menu', currentDate, proposedDate, reason: 'MOVES' }
    ]);
  });

  test.each(['2027-03-10', '2027-03-25', null])(
    'reports a task whose date was changed to %s',
    (currentDate) => {
      const tasks = [task(currentDate, -1)];

      expect(proposeNewDueDates({ oldDate: '2027-03-20', newDate: '2027-03-29', tasks })).toEqual([
        {
          taskId: 'task-1',
          title: 'Conferma il menu',
          currentDate,
          proposedDate: null,
          reason: 'OFF_PLAN'
        }
      ]);
    }
  );

  test('leaves out a task an interrupted attempt already moved', () => {
    const tasks = [task('2027-03-28', -1)];

    expect(proposeNewDueDates({ oldDate: '2027-03-20', newDate: '2027-03-29', tasks })).toEqual([]);
  });

  test('leaves out a task that does not follow the event', () => {
    const tasks = [task('2027-03-20', null)];

    expect(proposeNewDueDates({ oldDate: '2027-03-20', newDate: '2027-03-29', tasks })).toEqual([]);
  });

  test('reports a task whose time was changed on the same day', () => {
    const tasks = [{ ...task(null, -1), dueAt: '2027-03-19T17:00:00.000Z' }];

    expect(
      proposeNewDueDates({ oldDate: '2027-03-20', newDate: '2027-03-29', tasks })
    ).toMatchObject([{ currentDate: '2027-03-19', proposedDate: null, reason: 'OFF_PLAN' }]);
  });

  test('says which tasks stayed behind when the date was changed on the event itself', () => {
    const tasks = [task('2027-03-19', -1), task('2027-03-10', -1)];

    expect(
      proposeNewDueDates({ oldDate: '2027-03-20', newDate: '2027-03-20', tasks })
    ).toMatchObject([{ currentDate: '2027-03-10', proposedDate: null, reason: 'OFF_PLAN' }]);
  });
});
