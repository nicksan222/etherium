import { DomainError } from './domain-error';
import { addMoney, multiplyMoney } from './money';
import type { Money } from './money';

export type BudgetLine = {
  direction: 'COST' | 'REVENUE';
  basis: 'FIXED' | 'PER_GUEST';
  plannedAmount: Money | null;
  chosenAmount: Money | null;
};

export type BudgetTotals = { costs: Money; revenues: Money; balance: Money };

const zero: Money = { amountMicros: '0', currencyCode: 'EUR' };

/** Totals an event for a number of guests. A line without any amount yet counts as zero. */
export function calculateBudget(lines: BudgetLine[], guests: number): BudgetTotals {
  if (!Number.isSafeInteger(guests) || guests < 0)
    throw new DomainError(
      'GUESTS_INVALID',
      'Il numero di ospiti deve essere un numero intero, zero o più.'
    );

  const total = (direction: BudgetLine['direction']) =>
    lines
      .filter((line) => line.direction === direction)
      .map((line) => lineAmount(line, guests))
      .reduce(addMoney, zero);

  const costs = total('COST');
  const revenues = total('REVENUE');

  return { costs, revenues, balance: addMoney(revenues, multiplyMoney(costs, '-1')) };
}

/** The fewest guests that cover the fixed costs, or `null` if a guest never leaves a margin. */
export function breakEvenGuests({
  fixedCosts,
  pricePerGuest,
  variableCostPerGuest
}: Record<'fixedCosts' | 'pricePerGuest' | 'variableCostPerGuest', Money>): number | null {
  const margin = exactMicros(pricePerGuest) - exactMicros(variableCostPerGuest);
  const toCover = exactMicros(fixedCosts);

  if (margin <= 0n) return null;

  if (toCover <= 0n) return 0;

  return Number((toCover + margin - 1n) / margin);
}

/**
 * The break-even of an event. Fixed revenues cover part of the fixed costs first. When they cover
 * more than that and each guest costs more than they bring, the event is in profit `upTo` a number
 * of guests. `NO_PRICE` means that no revenue grows with the guests, so there is no answer.
 */
export function eventBreakEven(
  lines: BudgetLine[]
): number | { upTo: number } | 'NEVER' | 'NO_PRICE' {
  if (!lines.some(({ direction, basis }) => direction === 'REVENUE' && basis === 'PER_GUEST'))
    return 'NO_PRICE';

  // Added without rounding, because a fraction of a cent counts once for each guest.
  const total = (basis: BudgetLine['basis'], direction: BudgetLine['direction']) =>
    lines
      .filter((line) => line.basis === basis && line.direction === direction)
      .map(({ chosenAmount, plannedAmount }) => chosenAmount ?? plannedAmount ?? zero)
      .reduce(addMoney, zero);

  const surplus = exactMicros(total('FIXED', 'REVENUE')) - exactMicros(total('FIXED', 'COST'));
  const pricePerGuest = total('PER_GUEST', 'REVENUE');
  const variableCostPerGuest = total('PER_GUEST', 'COST');
  const lossPerGuest = exactMicros(variableCostPerGuest) - exactMicros(pricePerGuest);

  if (surplus >= 0n) return lossPerGuest > 0n ? { upTo: Number(surplus / lossPerGuest) } : 0;

  const fixedCosts: Money = { amountMicros: String(-surplus), currencyCode: 'EUR' };

  return breakEvenGuests({ fixedCosts, pricePerGuest, variableCostPerGuest }) ?? 'NEVER';
}

/** Rounds fixed lines to the cent too, so the balance is exactly revenues minus costs. */
function lineAmount({ basis, plannedAmount, chosenAmount }: BudgetLine, guests: number): Money {
  return multiplyMoney(
    chosenAmount ?? plannedAmount ?? zero,
    basis === 'PER_GUEST' ? String(guests) : '1'
  );
}

/** Reads the amount through `addMoney`, which checks it and, unlike a product, never rounds. */
function exactMicros(value: Money): bigint {
  return BigInt(addMoney(value, zero).amountMicros);
}
