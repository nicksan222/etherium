import { describe, expect, test } from 'vite-plus/test';

import { addMoney, multiplyMoney, percentOf } from './money';
import type { Money } from './money';

const euros = (amountMicros: string): Money => ({ amountMicros, currencyCode: 'EUR' });

describe('addMoney', () => {
  test('adds amounts beyond the safe integers of a number', () => {
    expect(addMoney(euros('9007199254740993'), euros('2'))).toEqual(euros('9007199254740995'));
  });

  test('rejects two currencies', () => {
    const dollars = { amountMicros: '1', currencyCode: 'USD' } as unknown;

    expect(() => addMoney(euros('1'), dollars as Money)).toThrow('EUR and USD');
  });

  test.each(['', '1.5', '1e6', ' 1', 'abc'])('rejects the amount "%s"', (amount) => {
    expect(() => addMoney(euros(amount), euros('0'))).toThrow('amountMicros');
  });
});

describe('multiplyMoney', () => {
  test('82.50 for 95 guests is 7,837.50', () => {
    expect(multiplyMoney(euros('82500000'), '95')).toEqual(euros('7837500000'));
  });

  test.each([
    ['0.125', '1250000'],
    ['0.001', '10000'],
    ['1.5', '15000000'],
    ['-2', '-20000000']
  ])('10.00 times %s', (quantity, amount) => {
    expect(multiplyMoney(euros('10000000'), quantity)).toEqual(euros(amount));
  });

  test.each(['0.0001', '1,5', '', '.5', 'NaN'])('rejects the quantity "%s"', (quantity) => {
    expect(() => multiplyMoney(euros('1'), quantity)).toThrow('three decimals');
  });
});

describe('percentOf', () => {
  test('10% of 7,837.50 is 783.75', () => {
    expect(percentOf(euros('7837500000'), '10')).toEqual(euros('783750000'));
  });

  test('rounds half a cent away from zero, so a discount cancels an equal price', () => {
    expect(percentOf(euros('50000'), '10')).toEqual(euros('10000'));
    expect(percentOf(euros('40000'), '10')).toEqual(euros('0'));
    expect(percentOf(euros('-50000'), '10')).toEqual(euros('-10000'));
    expect(percentOf(euros('-40000'), '10')).toEqual(euros('0'));
  });
});
