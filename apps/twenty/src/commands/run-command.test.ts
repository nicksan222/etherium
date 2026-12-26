import { beforeEach, expect, test } from 'vite-plus/test';

import { inMemoryActionLog } from '../__tests__/fakes/in-memory-action-log';
import { DomainError } from '../domain/domain-error';
import { requireDone, retryCommand, runCommand } from './run-command';

const command = 'offer.freeze';

const subject = { type: 'offer', id: 'offer-1' };

const idempotencyKey = 'offer-1:freeze';

let actionLog = inMemoryActionLog();

let effects = 0;

beforeEach(() => {
  actionLog = inMemoryActionLog();
  effects = 0;
});

const input = (execute: () => Promise<number> = async () => ++effects) => ({
  command,
  actor: { kind: 'MEMBER', memberId: 'member-1' } as const,
  subject,
  idempotencyKey,
  actionLog,
  execute
});

const failing = (error: Error) =>
  input(async () => {
    effects += 1;

    throw error;
  });

test('runs once: the same key again is already done', async () => {
  expect(await runCommand(input())).toEqual({ status: 'DONE', value: 1 });
  expect(await runCommand(input())).toEqual({ status: 'ALREADY_DONE' });
  expect(effects).toBe(1);
  expect(actionLog.entries).toMatchObject([
    { command, idempotencyKey, subject, status: 'DONE', errorCode: null }
  ]);
});

test('a second call while the first still runs changes nothing', async () => {
  const results = await Promise.all([runCommand(input()), runCommand(input())]);

  expect(results).toEqual([{ status: 'DONE', value: 1 }, { status: 'IN_PROGRESS' }]);
  expect(effects).toBe(1);
});

test('records the code of a refusal, throws it again and does not repeat the key', async () => {
  const refusal = new DomainError('OFFER_EMPTY', 'Aggiungi almeno una riga.');

  await expect(runCommand(failing(refusal))).rejects.toBe(refusal);
  expect(actionLog.entries).toMatchObject([{ status: 'FAILED', errorCode: 'OFFER_EMPTY' }]);
  expect(await runCommand(input())).toEqual({ status: 'PREVIOUS_ATTEMPT_FAILED' });
  expect(effects).toBe(1);
});

test('keeps the text of an unexpected error out of the log, which holds no personal data', async () => {
  await expect(runCommand(failing(new Error('mario@example.com')))).rejects.toThrow('mario');
  expect(actionLog.entries).toMatchObject([{ status: 'FAILED', errorCode: 'UNEXPECTED' }]);
});

test('a command interrupted long ago counts as failed, not as running forever', async () => {
  actionLog.interrupted(idempotencyKey, new Date(Date.now() - 16 * 60_000));

  expect(await runCommand(input())).toEqual({ status: 'PREVIOUS_ATTEMPT_FAILED' });
});

test('a new attempt after a failure uses the next key', async () => {
  await expect(retryCommand(failing(new Error('offline')))).rejects.toThrow('offline');
  await expect(retryCommand(failing(new Error('offline')))).rejects.toThrow('offline');

  expect(await retryCommand(input())).toEqual({ status: 'DONE', value: 3 });
  expect(await retryCommand(input())).toEqual({ status: 'ALREADY_DONE' });
  expect(actionLog.entries.map((entry) => entry.idempotencyKey)).toEqual([
    idempotencyKey,
    `${idempotencyKey}:2`,
    `${idempotencyKey}:3`
  ]);
});

test('only a command that ran now gives its value', () => {
  expect(requireDone({ status: 'DONE', value: 1 })).toBe(1);
  expect(() => requireDone({ status: 'ALREADY_DONE' })).toThrow('già stata eseguita');
  expect(() => requireDone({ status: 'IN_PROGRESS' })).toThrow('già in corso');
});
