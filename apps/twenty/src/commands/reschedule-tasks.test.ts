import { beforeEach, expect, test } from 'vite-plus/test';

import { inMemoryEvent, taskItems } from '../__tests__/fakes/in-memory-event';
import { applyTemplate } from './apply-template';
import { proposeReschedule, rescheduleTasks } from './reschedule-tasks';

const actor = { kind: 'MEMBER', memberId: 'member-1' } as const;

const move = { eventProjectId: 'event-1', newDate: '2027-06-20', actor };

let event = inMemoryEvent();

beforeEach(async () => {
  event = inMemoryEvent();
  event.items.push(...taskItems(3));
  await applyTemplate({ ...move, templateId: 'template-1' }, event);
  event.rows.tasks[1]!.dueDate = '2027-06-01';
});

const dueDates = () => event.rows.tasks.map(({ dueDate }) => dueDate);

test('shows what would change and changes nothing', async () => {
  expect(await proposeReschedule(move, event)).toMatchObject([
    { taskId: 'task-1', proposedDate: '2027-05-30', reason: 'MOVES' },
    { taskId: 'task-2', proposedDate: null, reason: 'OFF_PLAN' },
    { taskId: 'task-3', proposedDate: '2027-06-13', reason: 'MOVES' }
  ]);
  expect(dueDates()).toEqual(['2027-05-23', '2027-06-01', '2027-06-06']);
  expect(event.rows.events).toMatchObject([{ eventDate: '2027-06-13' }]);
});

test('moves the event and only the confirmed tasks, never one edited by hand', async () => {
  const confirmedTaskIds = ['task-1', 'task-2'];

  expect(await rescheduleTasks({ ...move, confirmedTaskIds }, event)).toEqual({ moved: 1 });
  expect(dueDates()).toEqual(['2027-05-30', '2027-06-01', '2027-06-06']);
  expect(event.rows.events).toMatchObject([{ eventDate: '2027-06-20' }]);
});

test('repeating a move that stopped halfway completes it', async () => {
  const confirmedTaskIds = ['task-1', 'task-3'];
  const { setDueDate } = event.eventPlan;

  event.eventPlan.setDueDate = async (id, date) => {
    if (id === 'task-3') throw new Error('offline');

    return setDueDate(id, date);
  };

  await expect(rescheduleTasks({ ...move, confirmedTaskIds }, event)).rejects.toThrow('offline');

  event.eventPlan.setDueDate = setDueDate;

  expect(await rescheduleTasks({ ...move, confirmedTaskIds }, event)).toEqual({ moved: 1 });
  expect(dueDates()).toEqual(['2027-05-30', '2027-06-01', '2027-06-13']);
});

test('refuses a date that does not exist', async () => {
  await expect(proposeReschedule({ ...move, newDate: '2027-02-30' }, event)).rejects.toMatchObject({
    code: 'DATE_INVALID'
  });
});
