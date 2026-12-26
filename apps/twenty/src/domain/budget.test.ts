import { describe, expect, test } from 'vite-plus/test';

import { breakEvenGuests, calculateBudget, eventBreakEven } from './budget';
import type { BudgetLine } from './budget';
import type { Money } from './money';

const micros = (amountMicros: string): Money => ({ amountMicros, currencyCode: 'EUR' });

const euros = (amount: number): Money => micros(`${amount}000000`);

const line = (changes: Partial<BudgetLine>): BudgetLine => ({
  direction: 'COST',
  basis: 'FIXED',
  plannedAmount: null,
  chosenAmount: null,
  ...changes
});

describe('calculateBudget', () => {
  test('separates costs from revenues and multiplies only the lines per guest', () => {
    const lines = [
      line({ plannedAmount: euros(4000) }),
      line({ basis: 'PER_GUEST', plannedAmount: euros(40) }),
      line({ direction: 'REVENUE', plannedAmount: euros(500) }),
      line({ direction: 'REVENUE', basis: 'PER_GUEST', plannedAmount: euros(90) })
    ];

    expect(calculateBudget(lines, 10)).toEqual({
      costs: euros(4400),
      revenues: euros(1400),
      balance: euros(-3000)
    });
  });

  test.each([
    ['the chosen amount over the planned one', euros(100), euros(80), euros(80)],
    ['a chosen amount of zero', euros(100), micros('0'), micros('0')],
    ['the planned amount until one is chosen', euros(100), null, euros(100)],
    ['nothing for a line without amounts', null, null, micros('0')]
  ])('counts %s', (_, plannedAmount, chosenAmount, costs) => {
    expect(calculateBudget([line({ plannedAmount, chosenAmount })], 1).costs).toEqual(costs);
  });

  test('a line per guest is worth nothing without guests', () => {
    const lines = [line({ basis: 'PER_GUEST', plannedAmount: euros(40) })];

    expect(calculateBudget(lines, 0).costs).toEqual(micros('0'));
  });

  test('multiplies by the guests before rounding to the cent', () => {
    const lines = [line({ basis: 'PER_GUEST', plannedAmount: micros('5000') })];

    expect(calculateBudget(lines, 4).costs).toEqual(micros('20000'));
  });

  test('rounds every line to the cent, so the balance is exactly the difference', () => {
    const lines = [
      line({ plannedAmount: micros('5000') }),
      line({ direction: 'REVENUE', plannedAmount: micros('14000') })
    ];

    expect(calculateBudget(lines, 0)).toEqual({
      costs: micros('10000'),
      revenues: micros('10000'),
      balance: micros('0')
    });
  });

  test.each([-1, 1.5, Number.NaN, 1e21])('refuses %d guests', (guests) => {
    expect(() => calculateBudget([], guests)).toThrow(
      expect.objectContaining({ code: 'GUESTS_INVALID' })
    );
  });
});

describe('breakEvenGuests', () => {
  test.each([
    ['divides exactly', euros(4000), euros(90), euros(40), 80],
    ['rounds up to a whole guest', euros(4001), euros(90), euros(40), 81],
    ['needs no guests without fixed costs', euros(0), euros(90), euros(40), 0],
    ['never gives negative guests', euros(-100), euros(90), euros(40), 0],
    ['is never at a price equal to the cost', euros(4000), euros(40), euros(40), null],
    ['is never at a price below the cost', euros(4000), euros(30), euros(40), null],
    ['is never without a margin, even with no fixed costs', euros(0), euros(40), euros(40), null],
    ['keeps fractions of a cent', euros(1), micros('10000'), micros('9000'), 1000]
  ])('%s', (_, fixedCosts, pricePerGuest, variableCostPerGuest, guests) => {
    expect(breakEvenGuests({ fixedCosts, pricePerGuest, variableCostPerGuest })).toBe(guests);
  });
});

describe('eventBreakEven', () => {
  const fixedCost = line({ plannedAmount: euros(4000) });
  const menuCost = line({ basis: 'PER_GUEST', plannedAmount: euros(40) });
  const ticket = line({ direction: 'REVENUE', basis: 'PER_GUEST', plannedAmount: euros(90) });

  test.each<[string, BudgetLine[], ReturnType<typeof eventBreakEven>]>([
    ['costs and a price for each guest', [fixedCost, menuCost, ticket], 80],
    [
      'a sponsor that pays part of the fixed costs',
      [fixedCost, menuCost, ticket, line({ direction: 'REVENUE', plannedAmount: euros(1000) })],
      60
    ],
    [
      'a price that does not cover the cost of a guest',
      [fixedCost, menuCost, { ...ticket, chosenAmount: euros(40) }],
      'NEVER'
    ],
    [
      'fixed revenues above every cost, and a loss on each guest',
      [
        line({ plannedAmount: euros(900) }),
        line({ basis: 'PER_GUEST', plannedAmount: euros(45) }),
        line({ direction: 'REVENUE', plannedAmount: euros(9000) }),
        line({ direction: 'REVENUE', basis: 'PER_GUEST', plannedAmount: euros(5) })
      ],
      { upTo: 202 }
    ],
    [
      'fixed revenues above every cost, and guests who pay for themselves',
      [menuCost, { ...ticket, chosenAmount: euros(40) }],
      0
    ],
    [
      // 100 guests leave 18 cents uncovered.
      'a price with fractions of a cent',
      [
        line({ plannedAmount: euros(4182) }),
        menuCost,
        { ...ticket, plannedAmount: micros('81818182') }
      ],
      101
    ],
    ['no revenue that grows with the guests', [fixedCost, menuCost], 'NO_PRICE']
  ])('with %s', (_case, lines, expected) => {
    expect(eventBreakEven(lines)).toEqual(expected);
  });
});
