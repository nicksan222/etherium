import { DomainError } from './domain-error';
import type { Money } from './money';

type Currency = { amountMicros?: number | string | null; currencyCode?: string | null };

/** An empty amount is `null`. Another currency is refused, since nothing here converts it. */
export function toMoney(currency: Currency | null | undefined): Money | null {
  const { amountMicros, currencyCode } = currency ?? {};

  if (amountMicros === null || amountMicros === undefined) return null;

  if (currencyCode !== 'EUR')
    throw new DomainError('CURRENCY_UNSUPPORTED', 'Gli importi devono essere in euro.');

  return { amountMicros: String(amountMicros), currencyCode };
}
