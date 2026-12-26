import { CoreApiClient } from 'twenty-client-sdk/core';

import { toMoney } from '../domain/currency';
import type { TemplateItem } from '../domain/template';
import { pageSize, readAll } from './all-pages';

export type TemplateRepository = { findItems(templateId: string): Promise<TemplateItem[]> };

export function templateRepository(client = new CoreApiClient()): TemplateRepository {
  return {
    async findItems(templateId) {
      const items = await readAll(async (after) => {
        const { templateItems } = await client.query({
          templateItems: {
            __args: { filter: { templateId: { eq: templateId } }, first: pageSize, after },
            edges: {
              node: {
                key: true,
                kind: true,
                title: true,
                dueOffsetDays: true,
                dependsOnKey: true,
                sortOrder: true,
                budgetDirection: true,
                budgetBasis: true,
                plannedAmount: { amountMicros: true, currencyCode: true }
              }
            },
            pageInfo: { hasNextPage: true, endCursor: true }
          }
        });

        return templateItems;
      });

      return items.map((item) => ({
        key: item.key ?? '',
        kind: item.kind === 'BUDGET_LINE' ? 'BUDGET_LINE' : 'TASK',
        title: item.title ?? '',
        dueOffsetDays: item.dueOffsetDays ?? 0,
        dependsOnKey: item.dependsOnKey || null,
        position: item.sortOrder ?? 0,
        budget:
          item.kind === 'BUDGET_LINE'
            ? {
                direction: item.budgetDirection ?? 'COST',
                basis: item.budgetBasis ?? 'FIXED',
                plannedAmount: toMoney(item.plannedAmount)
              }
            : null
      }));
    }
  };
}
