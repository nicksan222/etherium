import { describe, expect, test } from 'vite-plus/test';

import { formatErasure, parseErasures, remainingCopies } from './erasure';
import type { Erasure } from './erasure';

const first: Erasure = {
  personId: '11111111-1111-4111-8111-111111111111',
  erasedAt: '2027-06-15T10:00:00.000Z'
};

const second: Erasure = {
  personId: '22222222-2222-4222-8222-222222222222',
  erasedAt: '2027-06-16T10:00:00.000Z'
};

describe('formatErasure', () => {
  test('writes one JSON line', () => {
    expect(formatErasure(first)).toBe(
      '{"personId":"11111111-1111-4111-8111-111111111111","erasedAt":"2027-06-15T10:00:00.000Z"}\n'
    );
  });

  test('leaves out everything but the identifier and the date', () => {
    const person = { ...first, name: 'Ada Rossi', email: 'ada@example.com' };

    expect(formatErasure(person)).toBe(formatErasure(first));
  });
});

describe('parseErasures', () => {
  test('reads back what formatErasure writes', () => {
    expect(parseErasures(formatErasure(first) + formatErasure(second))).toEqual([first, second]);
  });

  test.each(['', '\n', ' \n\r\n'])('an empty register has no erasures: %j', (text) => {
    expect(parseErasures(text)).toEqual([]);
  });

  test('ignores blank lines, Windows line ends and a missing last newline', () => {
    const text = `\n${JSON.stringify(first)}\r\n  \r\n${JSON.stringify(second)}`;

    expect(parseErasures(text)).toEqual([first, second]);
  });

  test('drops a field the register should not hold', () => {
    const line = JSON.stringify({ ...first, name: 'Ada Rossi' });

    expect(parseErasures(line)).toEqual([first]);
  });

  test('keeps the first erasure of a person', () => {
    const again = { ...first, erasedAt: second.erasedAt };

    expect(parseErasures([first, second, again].map(formatErasure).join(''))).toEqual([
      first,
      second
    ]);
  });

  test.each([
    ['broken JSON', '{"personId":"1111'],
    ['null', 'null'],
    ['text', '"personId"'],
    ['a list', '[]'],
    ['no identifier', JSON.stringify({ erasedAt: first.erasedAt })],
    ['an identifier that is not text', JSON.stringify({ ...first, personId: 1 })],
    ['an incomplete identifier', JSON.stringify({ ...first, personId: '11111111-1111' })],
    ['text before the identifier', JSON.stringify({ ...first, personId: `Ada ${first.personId}` })],
    ['text after the identifier', JSON.stringify({ ...first, personId: `${first.personId} Ada` })],
    ['no date', JSON.stringify({ personId: first.personId })],
    ['a date that is not text', JSON.stringify({ ...first, erasedAt: 2027 })],
    ['a date that cannot be read', JSON.stringify({ ...first, erasedAt: 'ieri' })],
    [
      'a date that does not exist',
      JSON.stringify({ ...first, erasedAt: '2027-02-30T10:00:00.000Z' })
    ]
  ])('refuses %s and names its line, counting blank lines', (_case, line) => {
    expect(() => parseErasures(`${formatErasure(first)}\n${line}\n`)).toThrow(
      expect.objectContaining({
        name: 'DomainError',
        code: 'ERASURE_REGISTER_INVALID',
        message: expect.stringContaining('riga 3')
      })
    );
  });
});

test('names the copies that only people can deal with', () => {
  expect(remainingCopies).toEqual([
    expect.stringContaining('casella email'),
    expect.stringContaining('backup'),
    expect.stringContaining('documenti'),
    expect.stringContaining('titoli'),
    expect.stringContaining('interazioni')
  ]);
});
