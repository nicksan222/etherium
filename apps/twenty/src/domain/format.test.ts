import { expect, test } from 'vite-plus/test';

import { formatDate, formatMoney } from './format';

test.each([
  ['0', '0,00 €'],
  ['10085250000', '10.085,25 €'],
  ['-1234567500000', '-1.234.567,50 €'],
  ['-50000', '-0,05 €'],
  ['123456', '0,123456 €'],
  ['1500', '0,0015 €']
])('writes %s micros as %s', (amountMicros, expected) => {
  expect(formatMoney({ amountMicros, currencyCode: 'EUR' })).toBe(expected);
});

test('writes a date the Italian way', () => {
  expect(formatDate('2027-05-09')).toBe('09/05/2027');
});
