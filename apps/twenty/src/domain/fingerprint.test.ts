import { expect, test } from 'vite-plus/test';

import { canonicalize, fingerprint } from './fingerprint';
import type { ApprovalSubject } from './fingerprint';

const subject: ApprovalSubject = {
  subjectType: 'OFFER',
  subjectId: '11111111-1111-4111-8111-111111111111',
  recipient: 'cliente@example.com',
  account: null,
  amountMicros: '10085250000',
  currency: 'EUR',
  content: { lines: 2 }
};

const expected = '8ee31275fa221bf0f796c0aba3b1f5c9cb3d3c02885f505a17848f3731b1ccc7';

test('the fingerprint is the same whatever the order of the keys', () => {
  const reversed = Object.fromEntries(Object.entries(subject).toReversed()) as ApprovalSubject;

  expect(fingerprint(subject)).toBe(expected);
  expect(fingerprint(reversed)).toBe(expected);
});

test('one cent changes the fingerprint', () => {
  expect(fingerprint({ ...subject, amountMicros: '10085260000' })).not.toBe(expected);
});

test('sorts nested keys, keeps the order of lists and adds no spaces', () => {
  expect(canonicalize({ b: [2, { d: null, c: 'à "x"' }], a: true })).toBe(
    '{"a":true,"b":[2,{"c":"à \\"x\\"","d":null}]}'
  );
});

test.each([Number.NaN, Number.POSITIVE_INFINITY])('rejects %d, which JSON cannot hold', (value) => {
  expect(() => canonicalize({ value })).toThrow('finite');
});
