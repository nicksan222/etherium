import { expect, test } from 'vite-plus/test';

import { graphqlServer, page } from '../__tests__/fakes/graphql-server';
import { templateRepository } from './template';

test('reads tasks and budget lines, and empty fields as missing', async () => {
  const { client } = graphqlServer(
    page('templateItems', [
      { key: 'menu', kind: 'TASK', title: 'Menu', dueOffsetDays: -60, dependsOnKey: '' },
      {
        key: 'catering',
        kind: 'BUDGET_LINE',
        title: 'Catering',
        sortOrder: 2,
        budgetBasis: 'PER_GUEST',
        plannedAmount: { amountMicros: 45_000_000, currencyCode: 'EUR' }
      },
      { kind: 'BUDGET_LINE', plannedAmount: { amountMicros: null, currencyCode: null } }
    ])
  );
  const empty = { key: '', title: '', dueOffsetDays: 0, dependsOnKey: null, position: 0 };

  expect(await templateRepository(client).findItems('template-1')).toEqual([
    { ...empty, key: 'menu', kind: 'TASK', title: 'Menu', dueOffsetDays: -60, budget: null },
    {
      ...empty,
      key: 'catering',
      kind: 'BUDGET_LINE',
      title: 'Catering',
      position: 2,
      budget: {
        direction: 'COST',
        basis: 'PER_GUEST',
        plannedAmount: { amountMicros: '45000000', currencyCode: 'EUR' }
      }
    },
    {
      ...empty,
      kind: 'BUDGET_LINE',
      budget: { direction: 'COST', basis: 'FIXED', plannedAmount: null }
    }
  ]);
});
