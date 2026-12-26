import { DomainError } from './domain-error';
import { addMoney, multiplyMoney, percentOf } from './money';
import type { Money } from './money';

export type VatRate = '0' | '4' | '5' | '10' | '22';

export type OfferLine = {
  description: string;
  /** A decimal with at most three decimals. */
  quantity: string;
  /** Negative for a discount. */
  unitPrice: Money;
  vatRate: VatRate;
  position: number;
};

export type OfferTotals = {
  net: Money;
  vatByRate: Record<string, Money>;
  vat: Money;
  gross: Money;
};

const zero: Money = { amountMicros: '0', currencyCode: 'EUR' };

/** Rounds the VAT once per rate, as an invoice does, so many small lines do not add up errors. */
export function calculateOffer(lines: readonly OfferLine[]): OfferTotals {
  const netByRate: Record<string, Money> = {};

  for (const { unitPrice, quantity, vatRate } of lines)
    netByRate[vatRate] = addMoney(netByRate[vatRate] ?? zero, multiplyMoney(unitPrice, quantity));

  const vatByRate = Object.fromEntries(
    Object.entries(netByRate).map(([rate, net]) => [rate, percentOf(net, rate)])
  );
  const net = Object.values(netByRate).reduce(addMoney, zero);
  const vat = Object.values(vatByRate).reduce(addMoney, zero);

  return { net, vatByRate, vat, gross: addMoney(net, vat) };
}

/** Refuses an offer no client should receive. */
export function checkSendable(lines: readonly OfferLine[]): void {
  if (lines.length === 0)
    throw new DomainError('OFFER_EMPTY', "Aggiungi almeno una riga prima di inviare l'offerta.");

  if (!lines.every(({ quantity }) => isPositiveQuantity(quantity)))
    throw new DomainError(
      'OFFER_QUANTITY_INVALID',
      'Ogni riga deve avere una quantità maggiore di zero, con al massimo tre decimali.'
    );

  const { net, gross } = calculateOffer(lines);

  // With different rates a discount can turn only one of the two negative.
  if (isNegative(net) || isNegative(gross))
    throw new DomainError(
      'OFFER_TOTAL_NEGATIVE',
      "Gli sconti superano il prezzo: il totale dell'offerta non può essere negativo."
    );
}

function isPositiveQuantity(quantity: string): boolean {
  return /^\d+(?:\.\d{1,3})?$/.test(quantity) && /[1-9]/.test(quantity);
}

function isNegative({ amountMicros }: Money): boolean {
  return amountMicros.startsWith('-');
}
