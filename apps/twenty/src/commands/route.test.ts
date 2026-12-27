import { expect, test } from 'vite-plus/test';

import { DomainError } from '../domain/domain-error';
import { memberRoute, readFlag, readText, readTexts, requireId } from './route';

const id = '11111111-1111-4111-8111-111111111111';

test('runs for the person who called', async () => {
  expect(await memberRoute({ workspaceMemberId: 'member-1' }, async (actor) => actor)).toEqual({
    kind: 'MEMBER',
    memberId: 'member-1'
  });
});

test('refuses a caller without a person before running anything', async () => {
  let ran = false;

  const answer = await memberRoute({ workspaceMemberId: null }, async () => {
    ran = true;
  });

  expect(answer).toMatchObject({ status: 403, body: { code: 'MEMBER_REQUIRED' } });
  expect(ran).toBe(false);
});

test('answers a refusal with its code and message, and nothing else', async () => {
  const answer = await memberRoute({ workspaceMemberId: 'member-1' }, async () => {
    throw new DomainError('OFFER_EMPTY', 'Aggiungi almeno una riga.', { cause: 'private' });
  });

  expect(answer).toEqual({
    __twentyHttpResponse: true,
    status: 422,
    body: { code: 'OFFER_EMPTY', message: 'Aggiungi almeno una riga.' }
  });
});

test('leaves an unexpected error to the server', async () => {
  const offline = new Error('offline');

  await expect(
    memberRoute({ workspaceMemberId: 'member-1' }, () => Promise.reject(offline))
  ).rejects.toBe(offline);
});

test('reads an identifier from the body', () => {
  expect(requireId({ offerId: id }, 'offerId')).toBe(id);
});

test.each([null, 'text', {}, { offerId: 1 }, { offerId: `${id}"` }])(
  'refuses the body %j',
  (body) => {
    expect(() => requireId(body, 'offerId')).toThrow('record valido');
  }
);

test('reads what the person wrote, and nothing of another type', () => {
  expect(readText({ evidence: 'Email del 3 maggio' }, 'evidence')).toBe('Email del 3 maggio');
  expect(readText({ evidence: 1 }, 'evidence')).toBe('');
  expect(readText({}, 'toString')).toBe('');
  expect(readTexts({ taskIds: ['a', 1, 'b'] }, 'taskIds')).toEqual(['a', 'b']);
  expect(readTexts({}, 'taskIds')).toBeUndefined();
});

test('only a real true is a yes', () => {
  expect(readFlag({ isConfirmed: true }, 'isConfirmed')).toBe(true);
  expect(readFlag({ isConfirmed: 'true' }, 'isConfirmed')).toBe(false);
  expect(readFlag({}, 'isConfirmed')).toBe(false);
});
