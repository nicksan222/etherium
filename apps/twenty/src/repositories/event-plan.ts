import { CoreApiClient } from 'twenty-client-sdk/core';

import type { BudgetLine } from '../domain/budget';
import { dueInstant } from '../domain/calendar-date';
import type { DatedTask } from '../domain/template';
import { pageSize, readAll } from './all-pages';
import { alsoDeleted, createOnce } from './create-once';

type NewTask = {
  sourceKey: string;
  title: string;
  dueDate: string;
  dueOffsetDays: number;
  dependsOnId: string | null;
};

type NewBudgetLine = Omit<BudgetLine, 'chosenAmount'> & {
  sourceKey: string;
  name: string;
  source: string;
};

type Outcome = Promise<{ id: string; created: boolean }>;

/** The tasks and the budget lines of an event. */
export type EventPlanRepository = {
  createTask(eventProjectId: string, task: NewTask): Outcome;
  createBudgetLine(eventProjectId: string, line: NewBudgetLine): Outcome;
  /** The event that has a line with this key, also when the line is in the trash. */
  findEventOfLine(sourceKey: string): Promise<string | undefined>;
  findTasks(eventProjectId: string): Promise<DatedTask[]>;
  setDueDate(taskId: string, date: string): Promise<void>;
};

export function eventPlanRepository(client = new CoreApiClient()): EventPlanRepository {
  const findLine = async (sourceKey: string) => {
    const { budgetLines } = await client.query({
      budgetLines: {
        __args: { filter: { sourceKey: { eq: sourceKey }, ...alsoDeleted }, first: 1 },
        edges: { node: { id: true, eventProjectId: true } }
      }
    });

    return budgetLines?.edges[0]?.node;
  };

  return {
    createTask: (eventProjectId, { sourceKey, dueDate, ...task }) =>
      createOnce(
        async () => {
          const { createTask } = await client.mutation({
            createTask: {
              __args: {
                data: {
                  ...task,
                  eventProjectId,
                  status: 'TODO',
                  templateItemKey: sourceKey,
                  dueAt: dueInstant(dueDate)
                }
              },
              id: true
            }
          });

          return createTask!.id;
        },
        async () => {
          const { tasks } = await client.query({
            tasks: {
              __args: { filter: { templateItemKey: { eq: sourceKey }, ...alsoDeleted }, first: 1 },
              edges: { node: { id: true } }
            }
          });

          return tasks?.edges[0]?.node.id;
        }
      ),
    createBudgetLine: (eventProjectId, line) =>
      createOnce(
        async () => {
          const { createBudgetLine } = await client.mutation({
            createBudgetLine: { __args: { data: { ...line, eventProjectId } }, id: true }
          });

          return createBudgetLine!.id;
        },
        async () => (await findLine(line.sourceKey))?.id
      ),
    findEventOfLine: async (sourceKey) => (await findLine(sourceKey))?.eventProjectId ?? undefined,

    async findTasks(eventProjectId) {
      const nodes = await readAll(async (after) => {
        const { tasks } = await client.query({
          tasks: {
            __args: { filter: { eventProjectId: { eq: eventProjectId } }, first: pageSize, after },
            edges: { node: { id: true, title: true, dueAt: true, dueOffsetDays: true } },
            pageInfo: { hasNextPage: true, endCursor: true }
          }
        });

        return tasks;
      });

      return nodes.map(({ id, title, dueAt, dueOffsetDays }) => ({
        id,
        title: title ?? '',
        dueAt: dueAt ? new Date(dueAt).toISOString() : null,
        dueOffsetDays: dueOffsetDays ?? null
      }));
    },
    async setDueDate(taskId, date) {
      await client.mutation({
        updateTask: { __args: { id: taskId, data: { dueAt: dueInstant(date) } }, id: true }
      });
    }
  };
}
