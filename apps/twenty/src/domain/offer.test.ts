import { describe, expect, test } from 'vite-plus/test';

import { DomainError } from './domain-error';
import type { Money } from './money';
import { calculateOffer, checkSendable } from './offer';
import type { OfferLine, VatRate } from './offer';

const euros = (amountMicros: string): Money => ({ amountMicros, currencyCode: 'EUR' });

const line = (quantity: string, amountMicros: string, vatRate: VatRate = '10'): OfferLine => ({
  description: 'Menu',
  quantity,
  unitPrice: euros(amountMicros),
  vatRate,
  position: 1
});

describe('calculateOffer', () => {
  test('95 menus at 10% and one hall at 22%', () => {
    expect(calculateOffer([line('95', '82500000'), line('1', '1200000000', '22')])).toEqual({
      net: euros('9037500000'),
      vatByRate: { 10: euros('783750000'), 22: euros('264000000') },
      vat: euros('1047750000'),
      gross: euros('10085250000')
    });
  });

  test('rounds the VAT once per rate, not once per line', () => {
    const line005 = line('1', '50000');

    expect(calculateOffer([line005, line005, line005]).vat).toEqual(euros('20000'));
  });

  test('a discount lowers the VAT of its own rate', () => {
    expect(calculateOffer([line('1', '100000000'), line('1', '-10000000')])).toMatchObject({
      net: euros('90000000'),
      vat: euros('9000000'),
      gross: euros('99000000')
    });
  });

  test('an offer without lines is worth zero', () => {
    const zero = euros('0');

    expect(calculateOffer([])).toEqual({ net: zero, vatByRate: {}, vat: zero, gross: zero });
  });
});

describe('checkSendable', () => {
  test.each<[string, OfferLine[]]>([
    ['a priced line', [line('0.5', '82500000')]],
    ['a discount below the total', [line('1', '100000000'), line('1', '-10000000')]],
    ['a discount equal to the total', [line('1', '100000000'), line('1', '-100000000')]]
  ])('accepts %s', (_, lines) => {
    expect(() => checkSendable(lines)).not.toThrow();
  });

  test.each<[string, string, OfferLine[]]>([
    ['no lines', 'OFFER_EMPTY', []],
    ['a zero quantity', 'OFFER_QUANTITY_INVALID', [line('1', '1'), line('0.000', '1')]],
    ['a negative quantity', 'OFFER_QUANTITY_INVALID', [line('-1', '1')]],
    ['an unreadable quantity', 'OFFER_QUANTITY_INVALID', [line('1,5', '1')]],
    ['a fourth decimal', 'OFFER_QUANTITY_INVALID', [line('1.0005', '1')]],
    [
      'a negative net',
      'OFFER_TOTAL_NEGATIVE',
      [line('1', '-100000000', '0'), line('1', '95000000')]
    ],
    [
      'a negative gross',
      'OFFER_TOTAL_NEGATIVE',
      [line('1', '100000000', '0'), line('1', '-95000000')]
    ]
  ])('refuses %s', (_, code, lines) => {
    expect(() => checkSendable(lines)).toThrow(DomainError);
    expect(() => checkSendable(lines)).toThrow(expect.objectContaining({ code }));
  });
});
