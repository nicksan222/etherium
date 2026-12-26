import { EVENT_BUDGET_COMPONENT_UNIVERSAL_IDENTIFIER } from 'src/constants/event-budget';
import { calculateBudget, eventBreakEven } from 'src/domain/budget';
import type { BudgetLine } from 'src/domain/budget';
import { toMoney } from 'src/domain/currency';
import { formatMoney } from 'src/domain/format';
import { defineFrontComponent } from 'twenty-sdk/define';

import { Figures } from './shared/figures';
import { Panel } from './shared/panel';
import { equals, readRecord, readRecords } from './shared/records';

type Currency = Parameters<typeof toMoney>[0];

type Line = Pick<BudgetLine, 'direction' | 'basis'> & {
  plannedAmount: Currency;
  chosenAmount: Currency;
};

async function load(eventProjectId: string) {
  const [event, records] = await Promise.all([
    readRecord<{ expectedGuests: number | null }>('eventProjects', eventProjectId),
    readRecords<Line>('budgetLines', { filter: equals('eventProjectId', eventProjectId) })
  ]);
  const lines = records.map(({ direction, basis, plannedAmount, chosenAmount }) => ({
    direction,
    basis,
    plannedAmount: toMoney(plannedAmount),
    chosenAmount: toMoney(chosenAmount)
  }));
  const guests = event?.expectedGuests ?? 0;

  return { guests, breakEven: eventBreakEven(lines), ...calculateBudget(lines, guests) };
}

const breakEvenTexts = { NEVER: 'mai', NO_PRICE: 'nessun ricavo per ospite' };

function showBreakEven(breakEven: ReturnType<typeof eventBreakEven>): string {
  if (typeof breakEven === 'string') return breakEvenTexts[breakEven];

  return typeof breakEven === 'number'
    ? `${breakEven} ospiti`
    : `in utile fino a ${breakEven.upTo} ospiti`;
}

const EventBudget = () => (
  <Panel load={load}>
    {({ guests, costs, revenues, balance, breakEven }) => (
      <Figures
        rows={[
          ['Ospiti previsti', String(guests)],
          ['Costi', formatMoney(costs)],
          ['Ricavi', formatMoney(revenues)],
          ['Saldo', formatMoney(balance)],
          ['Pareggio', showBreakEven(breakEven)]
        ]}
      />
    )}
  </Panel>
);

export default defineFrontComponent({
  universalIdentifier: EVENT_BUDGET_COMPONENT_UNIVERSAL_IDENTIFIER,
  name: 'event-budget',
  component: EventBudget
});
