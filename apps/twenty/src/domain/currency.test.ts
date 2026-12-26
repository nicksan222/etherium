import { expect, test } from 'vite-plus/test';

import { toMoney } from './currency';

test('reads an amount in euros, also when it comes as a number', () => {
  expect(toMoney({ amountMicros: 82_500_000, currencyCode: 'EUR' })).toEqual({
    amountMicros: '82500000',
    currencyCode: 'EUR'
  });
});

test.each([null, undefined, {}, { amountMicros: null, currencyCode: 'EUR' }])(
  'an empty amount %j is null and not zero',
  (currency) => {
    expect(toMoney(currency)).toBeNull();
  }
);

test('refuses another currency', () => {
  expect(() => toMoney({ amountMicros: 1, currencyCode: 'USD' })).toThrow('in euro');
});
