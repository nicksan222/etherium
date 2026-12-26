import { describe, expect, test } from 'vite-plus/test';

import { checkApprovable, checkUsable, findOpen } from './approval';
import type { Approval } from './approval';
import { fingerprint } from './fingerprint';
import type { ApprovalSubject } from './fingerprint';

const subject: ApprovalSubject = {
  content: { guests: 95 },
  amountMicros: '10085250000',
  currency: 'EUR',
  recipient: 'cliente@example.com',
  account: null,
  subjectType: 'OFFER',
  subjectId: '11111111-1111-4111-8111-111111111111'
};

const oneCentMore: ApprovalSubject = { ...subject, amountMicros: '10085260000' };

const valid: Approval = {
  id: '22222222-2222-4222-8222-222222222222',
  status: 'VALID',
  fingerprint: fingerprint(subject),
  expiresAt: '2027-06-15T10:00:00.000Z'
};

const requested: Approval = { ...valid, status: 'REQUESTED' };

const before = new Date('2027-06-15T09:59:59.999Z');

const atExpiry = new Date('2027-06-15T10:00:00.000Z');

const refusal = (code: string): unknown => expect.objectContaining({ name: 'DomainError', code });

const unreadableInstants = [
  '',
  'never',
  'until 2099',
  '2099',
  '2099-01-01',
  '2099-01-01T00:00:00',
  '2099-13-01T00:00:00Z',
  '2099-02-30T00:00:00Z'
];

describe('checkApprovable', () => {
  test('a request can be approved until the instant before it expires', () => {
    expect(() => checkApprovable(requested, before)).not.toThrow();
  });

  test.each(['VALID', 'USED', 'SUPERSEDED', 'REJECTED'] as const)(
    'refuses an approval that is %s, even when it has also expired',
    (status) => {
      expect(() => checkApprovable({ ...requested, status }, atExpiry)).toThrow(
        refusal('APPROVAL_NOT_REQUESTED')
      );
    }
  );

  test('refuses a request at the instant it expires', () => {
    expect(() => checkApprovable(requested, atExpiry)).toThrow(refusal('APPROVAL_EXPIRED'));
  });
});

test('finds the first approval in a state, unless it expired', () => {
  const approvals = [{ ...valid, status: 'USED' as const }, requested, valid];

  expect(findOpen(approvals, before, ['VALID'])).toBe(valid);
  expect(findOpen(approvals, before, ['REQUESTED', 'VALID'])).toBe(requested);
  expect(findOpen(approvals, atExpiry, ['VALID'])).toBeUndefined();
});

describe('checkUsable', () => {
  test('a valid approval can be used for the content it was given for', () => {
    expect(() => checkUsable(valid, subject, before)).not.toThrow();
  });

  test.each([
    ['USED', 'APPROVAL_ALREADY_USED'],
    ['REQUESTED', 'APPROVAL_NOT_VALID'],
    ['REJECTED', 'APPROVAL_NOT_VALID'],
    ['SUPERSEDED', 'APPROVAL_NOT_VALID']
  ] as const)('%s is refused as %s before expiry and content are checked', (status, code) => {
    expect(() => checkUsable({ ...valid, status }, oneCentMore, atExpiry)).toThrow(refusal(code));
  });

  test('is refused at the instant it expires, before the content is checked', () => {
    expect(() => checkUsable(valid, oneCentMore, atExpiry)).toThrow(refusal('APPROVAL_EXPIRED'));
  });

  test('one cent more needs a new approval', () => {
    expect(() => checkUsable(valid, oneCentMore, before)).toThrow(
      refusal('APPROVAL_CONTENT_CHANGED')
    );
  });

  test('reads an expiry written with an offset', () => {
    const approval = { ...valid, expiresAt: '2027-06-15T12:00:00+02:00' };

    expect(() => checkUsable(approval, subject, before)).not.toThrow();
    expect(() => checkUsable(approval, subject, atExpiry)).toThrow(refusal('APPROVAL_EXPIRED'));
  });

  test.each(unreadableInstants)('treats the unreadable expiry "%s" as expired', (expiresAt) => {
    expect(() => checkUsable({ ...valid, expiresAt }, subject, before)).toThrow(
      refusal('APPROVAL_EXPIRED')
    );
  });

  test('refuses when the current time is not a valid date', () => {
    expect(() => checkUsable(valid, subject, new Date(Number.NaN))).toThrow(
      refusal('APPROVAL_EXPIRED')
    );
  });
});
